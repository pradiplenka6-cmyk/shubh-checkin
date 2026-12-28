(function () {
  function findControlsAnchor() {
    const colorRow = Array.from(document.querySelectorAll("label, div, p")).find(
      (el) => (el.textContent || "").includes("कार्ड का कलर चुनें")
    );
    if (colorRow) {
      return colorRow.closest(".controls > div") || colorRow.parentElement;
    }
    return document.getElementById("statusCard") || document.querySelector(".status-card");
  }

  function renderQrInBox(qrBox, html) {
    if (!qrBox) return;
    qrBox.innerHTML = html;
  }

  function initShagunTools() {
    const card = document.getElementById("statusCard") || document.querySelector(".status-card");
    if (!card || document.getElementById("shagunQrPngPanel")) return;

    const anchor = findControlsAnchor();
    if (!anchor) return;

    const panel = document.createElement("div");
    panel.id = "shagunQrPngPanel";
    panel.style.cssText =
      "margin-top:12px;padding:12px;border-radius:14px;border:1px solid rgba(212,175,55,0.45);background:#121524;display:flex;flex-direction:column;gap:10px;";

    panel.innerHTML = `
      <div style="font-weight:700;color:#f3d27a;font-size:14px;">Voice QR व PNG डाउनलोड</div>
      <input id="voiceQrLinkInput" type="url" placeholder="Voice QR लिंक (YouTube / Drive / Audio)"
        style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #39415e;background:#0b0e19;color:#fff;font-size:14px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" id="makeVoiceQrBtn"
          style="flex:1;min-width:130px;padding:10px;border-radius:10px;border:none;background:#d4af37;color:#111;font-weight:700;cursor:pointer;">
          QR लिंक लगाएँ
        </button>
        <label for="uploadVoiceQrFile"
          style="flex:1;min-width:130px;padding:10px;border-radius:10px;border:1px solid #d4af37;background:#1c1912;color:#f3d27a;font-weight:700;text-align:center;cursor:pointer;">
          QR इमेज चुनें
        </label>
        <input id="uploadVoiceQrFile" type="file" accept="image/*" style="display:none;">
      </div>
      <button type="button" id="downloadShagunCardPngBtn"
        style="width:100%;padding:11px;border-radius:10px;border:none;background:#1f9d55;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">
        Shagun Card PNG डाउनलोड करें
      </button>
    `;

    anchor.insertAdjacentElement("afterend", panel);

    const qrBox = card.querySelector(".qr-box");
    const linkInput = document.getElementById("voiceQrLinkInput");
    const makeQrBtn = document.getElementById("makeVoiceQrBtn");
    const fileInput = document.getElementById("uploadVoiceQrFile");
    const dlBtn = document.getElementById("downloadShagunCardPngBtn");

    makeQrBtn.addEventListener("click", () => {
      const val = (linkInput.value || "").trim();
      if (!val) {
        alert("पहले Voice QR लिंक डालो");
        return;
      }
      const qrUrl =
        "https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=" +
        encodeURIComponent(val);
      renderQrInBox(
        qrBox,
        `<img src="${qrUrl}" alt="Voice QR" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain;border-radius:8px;background:#fff;">`
      );
    });

    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        renderQrInBox(
          qrBox,
          `<img src="${e.target.result}" alt="Voice QR" style="width:100%;height:100%;object-fit:contain;border-radius:8px;background:#fff;">`
        );
      };
      reader.readAsDataURL(file);
    });

    dlBtn.addEventListener("click", async () => {
      if (typeof html2canvas !== "function") {
        alert("html2canvas load nahi hua");
        return;
      }
      try {
        const canvas = await html2canvas(card, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#0c0d14"
        });
        const dataUrl = canvas.toDataURL("image/png");
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.download = "shubh-shagun-card.png";
            a.href = url;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
          } else {
            window.open(dataUrl, "_blank");
          }
        }, "image/png");
      } catch (err) {
        alert("Error: " + (err && err.message ? err.message : err));
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShagunTools);
  } else {
    initShagunTools();
  }
})();
