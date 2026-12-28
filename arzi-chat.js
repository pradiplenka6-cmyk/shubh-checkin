(function () {
  const DEITIES = [
    { name: "शिव जी", img: "" },
    { name: "हनुमान जी", img: "" },
    { name: "गणेश जी", img: "" },
    { name: "दुर्गा माँ", img: "" },
    { name: "कृष्ण जी", img: "" },
    { name: "राम जी", img: "" },
    { name: "लक्ष्मी माँ", img: "" },
    { name: "सरस्वती माँ", img: "" }
  ];

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function avatarSvg(label) {
    const text = encodeURIComponent(label.slice(0, 2));
    return (
      "data:image/svg+xml;utf8," +
      `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>` +
      `<rect width='100%' height='100%' rx='60' fill='#221b0c' stroke='#d4af37' stroke-width='5'/>` +
      `<text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' fill='#f3d27a' font-size='34' font-family='sans-serif'>${text}</text>` +
      `</svg>`
    );
  }

  function pickBlessingLine(text, mode) {
    if (mode === "tathastu") return "तथास्तु।";
    if (mode === "ashirwad") return "आशीर्वाद है।";
    return text.trim().length % 2 === 0 ? "तथास्तु।" : "आशीर्वाद है।";
  }

  function mountArziWidget() {
    if (document.getElementById("arziSection")) return;

    const wrap = document.createElement("section");
    wrap.id = "arziSection";
    wrap.style.cssText =
      "margin:24px auto;max-width:540px;padding:14px;border-radius:14px;border:1px solid #d4af37;background:#121524;color:#fff;";

    wrap.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div style="font-weight:700;color:#f3d27a;font-size:15px;">भगवान अर्जी चार्ट</div>
        <button id="toggleArziChartBtn" type="button"
          style="padding:6px 12px;border-radius:8px;border:1px solid #d4af37;background:#0b0e19;color:#f3d27a;font-weight:700;cursor:pointer;">
          खोलें / बंद करें
        </button>
      </div>

      <div id="arziChartBody" style="display:flex;flex-direction:column;gap:10px;margin-top:10px;">
        <input id="deitySearchInput" type="search" placeholder="भगवान का नाम सर्च करें..."
          style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid #39415e;background:#0b0e19;color:#fff;font-size:14px;">

        <div id="deityList" style="display:flex;gap:8px;flex-wrap:wrap;"></div>

        <div id="arziBox" style="display:none;flex-direction:column;gap:10px;padding-top:6px;border-top:1px solid rgba(212,175,55,0.25);">
          <div style="display:flex;align-items:center;gap:10px;">
            <img id="selectedDeityImg" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;background:#1a150b;">
            <div>
              <div id="selectedDeity" style="font-weight:700;color:#4ade80;font-size:15px;"></div>
              <div style="font-size:12px;color:#d6d0c0;">टैप करके चुना गया</div>
            </div>
          </div>

          <select id="blessingModeSelect"
            style="padding:9px;border-radius:10px;border:1px solid #39415e;background:#0b0e19;color:#fff;font-size:14px;">
            <option value="auto">ऑटो (तथास्तु / आशीर्वाद)</option>
            <option value="tathastu">तथास्तु</option>
            <option value="ashirwad">आशीर्वाद है</option>
          </select>

          <textarea id="arziText" rows="3" placeholder="अपनी भाषा में अर्जी लिखें..."
            style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;background:#0b0e19;color:#fff;border:1px solid #39415e;font-size:14px;"></textarea>

          <button id="sendArziBtn" type="button"
            style="padding:10px;border-radius:10px;border:none;background:#d4af37;color:#111;font-weight:700;cursor:pointer;">
            अर्जी छोड़ें
          </button>

          <div id="blessingCardWrap" style="display:none;flex-direction:column;gap:8px;">
            <div id="blessingCard"
              style="padding:18px;border-radius:14px;border:2px solid #d4af37;background:linear-gradient(160deg,#1a150b,#0d101b);text-align:center;">
              <div style="font-size:22px;color:#f3d27a;margin-bottom:6px;">ॐ</div>
              <img id="cardDeityImg" alt="" style="width:74px;height:74px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;margin:0 auto 8px;display:block;background:#1a150b;">
              <div id="cardDeity" style="font-size:16px;font-weight:700;color:#4ade80;margin-bottom:8px;"></div>
              <div id="cardArziText" style="font-size:14px;line-height:1.5;color:#e8e2d0;margin-bottom:12px;white-space:pre-wrap;"></div>
              <div id="arziReply" style="font-size:18px;font-weight:700;color:#f7e7b4;"></div>
            </div>

            <button id="downloadBlessingPngBtn" type="button"
              style="padding:10px;border-radius:10px;border:none;background:#1f9d55;color:#fff;font-weight:700;cursor:pointer;">
              आशीर्वाद कार्ड PNG डाउनलोड करें
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(wrap);

    let currentDeity = DEITIES[0];
    const bodyEl = wrap.querySelector("#arziChartBody");
    const searchInput = wrap.querySelector("#deitySearchInput");
    const listEl = wrap.querySelector("#deityList");
    const boxEl = wrap.querySelector("#arziBox");
    const selImg = wrap.querySelector("#selectedDeityImg");
    const selTitle = wrap.querySelector("#selectedDeity");
    const modeSel = wrap.querySelector("#blessingModeSelect");
    const textArea = wrap.querySelector("#arziText");
    const cardWrap = wrap.querySelector("#blessingCardWrap");
    const cardImg = wrap.querySelector("#cardDeityImg");
    const cardDeity = wrap.querySelector("#cardDeity");
    const cardArziText = wrap.querySelector("#cardArziText");
    const replyEl = wrap.querySelector("#arziReply");

    wrap.querySelector("#toggleArziChartBtn").onclick = () => {
      bodyEl.style.display = bodyEl.style.display === "none" ? "flex" : "none";
    };

    function selectDeity(item) {
      currentDeity = item;
      const src = item.img || avatarSvg(item.name);
      boxEl.style.display = "flex";
      selImg.src = src;
      selTitle.textContent = `${item.name} — Live ✓`;
      cardWrap.style.display = "none";
    }

    function renderDeities(filter) {
      const q = (filter || "").trim().toLowerCase();
      listEl.innerHTML = "";
      DEITIES.filter((d) => d.name.toLowerCase().includes(q)).forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = `${item.name} <span style="color:#4ade80;font-size:11px;">● Live ✓</span>`;
        btn.style.cssText =
          "padding:6px 10px;border-radius:999px;border:1px solid #39415e;background:#0b0e19;color:#fff;cursor:pointer;";
        btn.onclick = () => selectDeity(item);
        listEl.appendChild(btn);
      });
    }

    searchInput.addEventListener("input", () => renderDeities(searchInput.value));
    renderDeities("");

    wrap.querySelector("#sendArziBtn").onclick = () => {
      const txt = textArea.value.trim();
      if (!txt) return;
      const src = currentDeity.img || avatarSvg(currentDeity.name);
      cardImg.src = src;
      cardDeity.textContent = `${currentDeity.name} • Live ✓`;
      cardArziText.innerHTML = escapeHtml(txt);
      replyEl.textContent = pickBlessingLine(txt, modeSel.value);
      cardWrap.style.display = "flex";
    };

    wrap.querySelector("#downloadBlessingPngBtn").onclick = async () => {
      if (typeof html2canvas !== "function") {
        alert("html2canvas load nahi hua");
        return;
      }
      const target = wrap.querySelector("#blessingCard");
      try {
        const canvas = await html2canvas(target, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#0d101b"
        });
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.download = "ashirwad-card.png";
            a.href = url;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
          } else {
            window.open(canvas.toDataURL("image/png"), "_blank");
          }
        }, "image/png");
      } catch (err) {
        alert("Error: " + (err && err.message ? err.message : err));
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountArziWidget);
  } else {
    mountArziWidget();
  }
})();
