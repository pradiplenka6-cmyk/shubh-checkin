(function () {
  const I18N = {
    hi: {
      panelTitle: "भाषा, Voice QR व PNG डाउनलोड",
      langLabel: "भाषा चुनें:",
      qrPlaceholder: "Voice QR लिंक (YouTube / Drive / Audio)",
      makeQr: "QR लिंक लगाएँ",
      uploadQr: "QR इमेज चुनें",
      downloadPng: "Shagun Card PNG डाउनलोड करें",
      cardTitle: "शुभ शगुन कार्ड",
      qrCaption: "स्कैन करें • शगुन आशीर्वाद",
      needLink: "पहले Voice QR लिंक डालो",
      noHtml2Canvas: "html2canvas load nahi hua"
    },
    en: {
      panelTitle: "Language, Voice QR & PNG Download",
      langLabel: "Select Language:",
      qrPlaceholder: "Voice QR link (YouTube / Drive / Audio)",
      makeQr: "Apply QR Link",
      uploadQr: "Choose QR Image",
      downloadPng: "Download Shagun Card PNG",
      cardTitle: "Shubh Shagun Card",
      qrCaption: "Scan • Shagun Blessings",
      needLink: "Please enter a Voice QR link first",
      noHtml2Canvas: "html2canvas is not loaded"
    },
    or: {
      panelTitle: "ଭାଷା, Voice QR ଓ PNG ଡାଉନଲୋଡ୍",
      langLabel: "ଭାଷା ବାଛନ୍ତୁ:",
      qrPlaceholder: "Voice QR ଲିଙ୍କ୍ (YouTube / Drive / Audio)",
      makeQr: "QR ଲିଙ୍କ୍ ଲଗାନ୍ତୁ",
      uploadQr: "QR ଫଟୋ ବାଛନ୍ତୁ",
      downloadPng: "Shagun Card PNG ଡାଉନଲୋଡ୍ କରନ୍ତୁ",
      cardTitle: "ଶୁଭ ଶଗୁନ କାର୍ଡ",
      qrCaption: "ସ୍କାନ୍ କରନ୍ତୁ • ଶଗୁନ ଆଶୀର୍ବାଦ",
      needLink: "ପ୍ରଥମେ Voice QR ଲିଙ୍କ୍ ଦିଅନ୍ତୁ",
      noHtml2Canvas: "html2canvas load nahi hua"
    },
    mr: {
      panelTitle: "भाषा, Voice QR आणि PNG डाउनलोड",
      langLabel: "भाषा निवडा:",
      qrPlaceholder: "Voice QR लिंक (YouTube / Drive / Audio)",
      makeQr: "QR लिंक लावा",
      uploadQr: "QR इमेज निवडा",
      downloadPng: "Shagun Card PNG डाउनलोड करा",
      cardTitle: "शुभ शगुन कार्ड",
      qrCaption: "स्कॅन करा • शगुन आशीर्वाद",
      needLink: "आधी Voice QR लिंक टाका",
      noHtml2Canvas: "html2canvas load nahi hua"
    }
  };

  function findCard() {
    return (
      document.getElementById("statusCard") ||
      document.querySelector(".status-card") ||
      document.querySelector(".card-preview") ||
      document.body
    );
  }

  function findAnchor(card) {
    const nodes = Array.from(document.querySelectorAll("label, div, p, span"));
    const colorRow = nodes.find((el) =>
      (el.textContent || "").includes("कार्ड का कलर चुनें")
    );
    if (colorRow) {
      const box = colorRow.closest(".controls > div") || colorRow.parentElement;
      if (box) return { el: box, pos: "afterend" };
    }
    if (card && card !== document.body) {
      return { el: card, pos: "afterend" };
    }
    return { el: document.body, pos: "beforeend" };
  }

  function applyLang(lang, card) {
    const t = I18N[lang] || I18N.hi;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText("shagunPanelTitle", t.panelTitle);
    setText("shagunLangLabel", t.langLabel);
    setText("makeVoiceQrBtn", t.makeQr);
    setText("uploadVoiceQrLabel", t.uploadQr);
    setText("downloadShagunCardPngBtn", t.downloadPng);

    const linkInput = document.getElementById("voiceQrLinkInput");
    if (linkInput) linkInput.placeholder = t.qrPlaceholder;

    if (card) {
      const cardTitle = card.querySelector(".card-title");
      const qrCaption = card.querySelector(".qr-caption");
      if (cardTitle) cardTitle.textContent = t.cardTitle;
      if (qrCaption) qrCaption.textContent = t.qrCaption;
    }
  }

  function initShagunTools() {
    if (document.getElementById("shagunQrPngPanel")) return;
    const card = findCard();
    const anchor = findAnchor(card);

    const panel = document.createElement("div");
    panel.id = "shagunQrPngPanel";
    panel.style.cssText =
      "margin:12px 0;padding:12px;border-radius:14px;border:1px solid rgba(212,175,55,0.65);background:#121524;display:flex;flex-direction:column;gap:10px;position:relative;z-index:5;";

    panel.innerHTML = `
      <div id="shagunPanelTitle" style="font-weight:700;color:#f3d27a;font-size:14px;">भाषा, Voice QR व PNG डाउनलोड</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <label id="shagunLangLabel" for="shagunLangSelect" style="color:#e6dec8;font-size:13px;font-weight:600;">भाषा चुनें:</label>
        <select id="shagunLangSelect" style="flex:1;min-width:140px;padding:9px;border-radius:10px;border:1px solid #d4af37;background:#0b0e19;color:#fff;font-size:14px;">
          <option value="hi">हिन्दी (Hindi)</option>
          <option value="en">English</option>
          <option value="or">ଓଡ଼ିଆ (Odia)</option>
          <option value="mr">मराठी (Marathi)</option>
        </select>
      </div>
      <input id="voiceQrLinkInput" type="url" placeholder="Voice QR लिंक (YouTube / Drive / Audio)"
        style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #39415e;background:#0b0e19;color:#fff;font-size:14px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" id="makeVoiceQrBtn"
          style="flex:1;min-width:130px;padding:10px;border-radius:10px;border:none;background:#d4af37;color:#111;font-weight:700;cursor:pointer;">
          QR लिंक लगाएँ
        </button>
        <label id="uploadVoiceQrLabel" for="uploadVoiceQrFile"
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

    try {
      anchor.el.insertAdjacentElement(anchor.pos, panel);
    } catch (_) {
      document.body.appendChild(panel);
    }

    const langSelect = document.getElementById("shagunLangSelect");
    const linkInput = document.getElementById("voiceQrLinkInput");
    const makeQrBtn = document.getElementById("makeVoiceQrBtn");
    const fileInput = document.getElementById("uploadVoiceQrFile");
    const dlBtn = document.getElementById("downloadShagunCardPngBtn");

    const getQrBox = () =>
      (card && card.querySelector(".qr-box")) || document.querySelector(".qr-box");

    langSelect.addEventListener("change", () => applyLang(langSelect.value, card));

    makeQrBtn.addEventListener("click", () => {
      const t = I18N[langSelect.value] || I18N.hi;
      const val = (linkInput.value || "").trim();
      if (!val) return alert(t.needLink);
      const qrBox = getQrBox();
      const qrUrl =
        "https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=" +
        encodeURIComponent(val);
      if (qrBox) {
        qrBox.innerHTML = `<img src="${qrUrl}" alt="Voice QR" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain;border-radius:8px;background:#fff;">`;
      }
    });

    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      const qrBox = getQrBox();
      if (!file || !qrBox) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        qrBox.innerHTML = `<img src="${e.target.result}" alt="Voice QR" style="width:100%;height:100%;object-fit:contain;border-radius:8px;background:#fff;">`;
      };
      reader.readAsDataURL(file);
    });

    dlBtn.addEventListener("click", async () => {
      const t = I18N[langSelect.value] || I18N.hi;
      const target =
        document.getElementById("statusCard") ||
        document.querySelector(".status-card") ||
        card;
      if (typeof html2canvas !== "function") return alert(t.noHtml2Canvas);
      try {
        const bg = getComputedStyle(target).backgroundColor || "#0c0d14";
        const canvas = await html2canvas(target, {
          scale: 2,
          useCORS: true,
          backgroundColor: bg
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
  setTimeout(initShagunTools, 800);
})();
