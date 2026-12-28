(function () {
  const DEITIES = [
    { name: "शिव जी", tag: "ॐ", bg1: "#1d243b", bg2: "#0c101d", accent: "#93c5fd" },
    { name: "हनुमान जी", tag: "हं", bg1: "#3b1b12", bg2: "#170b08", accent: "#fb923c" },
    { name: "गणेश जी", tag: "गं", bg1: "#3a2410", bg2: "#160e07", accent: "#fbbf24" },
    { name: "दुर्गा माँ", tag: "दुं", bg1: "#3b1224", bg2: "#17070e", accent: "#f472b6" },
    { name: "कृष्ण जी", tag: "कृं", bg1: "#152b3a", bg2: "#09131b", accent: "#38bdf8" },
    { name: "राम जी", tag: "रां", bg1: "#332612", bg2: "#140f07", accent: "#facc15" },
    { name: "लक्ष्मी माँ", tag: "श्रीं", bg1: "#361724", bg2: "#16080e", accent: "#fda4af" },
    { name: "सरस्वती माँ", tag: "ऐं", bg1: "#29233d", bg2: "#100d1a", accent: "#c4b5fd" },
    { name: "शनिदेव", tag: "शं", bg1: "#1c2230", bg2: "#0b0e14", accent: "#cbd5e1" },
    { name: "राहु", tag: "रां", bg1: "#1e252b", bg2: "#0c1013", accent: "#94a3b8" },
    { name: "केतु", tag: "कें", bg1: "#2b241d", bg2: "#120f0c", accent: "#d6d3d1" },
    { name: "सूर्य देव", tag: "सूर्य", bg1: "#3d220c", bg2: "#180d05", accent: "#fb923c" },
    { name: "चंद्र देव", tag: "चं", bg1: "#1b2838", bg2: "#0b1118", accent: "#e0f2fe" },
    { name: "मंगल देव", tag: "मं", bg1: "#3b1414", bg2: "#170707", accent: "#f87171" },
    { name: "बुध देव", tag: "बुं", bg1: "#123326", bg2: "#071610", accent: "#4ade80" },
    { name: "गुरु बृहस्पति", tag: "गुरु", bg1: "#362b0d", bg2: "#161105", accent: "#fde047" },
    { name: "शुक्र देव", tag: "शुं", bg1: "#331b35", bg2: "#150a16", accent: "#e879f9" },
    { name: "भैरव बाबा", tag: "भै", bg1: "#2b141b", bg2: "#12070b", accent: "#fb7185" },
    { name: "महाकाल", tag: "महा", bg1: "#1b1629", bg2: "#0b0812", accent: "#f3d27a" }
  ];

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function createDeityAvatarDataUrl(deity) {
    const c = document.createElement("canvas");
    c.width = 180;
    c.height = 180;
    const ctx = c.getContext("2d");
    if (!ctx) return "";

    const grad = ctx.createLinearGradient(0, 0, 180, 180);
    grad.addColorStop(0, deity.bg1 || "#221b0c");
    grad.addColorStop(1, deity.bg2 || "#0d101b");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(90, 90, 88, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 6;
    ctx.strokeStyle = "#d4af37";
    ctx.stroke();

    ctx.fillStyle = deity.accent || "#f3d27a";
    ctx.font = "bold 46px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(deity.tag || "ॐ", 90, 94);

    return c.toDataURL("image/png");
  }

  function pickAutoBlessing(text) {
    const clean = text.trim();
    let sum = 0;
    for (let i = 0; i < clean.length; i++) sum += clean.charCodeAt(i);
    return sum % 2 === 0 ? "तथास्तु।" : "आशीर्वाद है।";
  }

  function mountArziWidget() {
    if (document.getElementById("arziSection")) return;

    const wrap = document.createElement("section");
    wrap.id = "arziSection";
    wrap.style.cssText =
      "margin:24px auto;max-width:560px;padding:14px;border-radius:14px;border:1px solid #d4af37;background:#121524;color:#fff;";

    wrap.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div style="font-weight:700;color:#f3d27a;font-size:15px;">भगवान अर्जी चार्ट</div>
        <button id="toggleArziChartBtn" type="button"
          style="padding:6px 12px;border-radius:8px;border:1px solid #d4af37;background:#0b0e19;color:#f3d27a;font-weight:700;cursor:pointer;">
          खोलें / बंद करें
        </button>
      </div>

      <div id="arziChartBody" style="display:flex;flex-direction:column;gap:10px;margin-top:10px;">
        <input id="deitySearchInput" type="search" placeholder="भगवान / ग्रह का नाम सर्च करें..."
          style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid #39415e;background:#0b0e19;color:#fff;font-size:14px;">

        <div id="deityList" style="display:flex;gap:8px;flex-wrap:wrap;max-height:190px;overflow-y:auto;padding-right:2px;"></div>

        <div id="arziBox" style="display:none;flex-direction:column;gap:10px;padding-top:8px;border-top:1px solid rgba(212,175,55,0.25);">
          <div style="display:flex;align-items:center;gap:10px;">
            <img id="selectedDeityImg" alt="" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;background:#1a150b;">
            <div>
              <div id="selectedDeity" style="font-weight:700;color:#f3d27a;font-size:16px;"></div>
              <div style="font-size:12px;color:#d6d0c0;">अपनी अर्जी लिखें</div>
            </div>
          </div>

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
              <img id="cardDeityImg" alt="" style="width:82px;height:82px;border-radius:50%;object-fit:cover;border:2px solid #d4af37;margin:0 auto 8px;display:block;background:#1a150b;">
              <div id="cardDeity" style="font-size:17px;font-weight:700;color:#f3d27a;margin-bottom:8px;"></div>
              <div id="cardArziText" style="font-size:14px;line-height:1.5;color:#e8e2d0;margin-bottom:12px;white-space:pre-wrap;"></div>
              <div id="arziReply" style="font-size:19px;font-weight:700;color:#fde68a;"></div>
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
      const src = createDeityAvatarDataUrl(item);
      boxEl.style.display = "flex";
      selImg.src = src;
      selTitle.textContent = item.name;
      cardWrap.style.display = "none";
    }

    function renderDeities(filter) {
      const q = (filter || "").trim().toLowerCase();
      listEl.innerHTML = "";
      DEITIES.filter((d) => d.name.toLowerCase().includes(q)).forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = item.name;
        btn.style.cssText =
          "padding:7px 12px;border-radius:999px;border:1px solid #39415e;background:#0b0e19;color:#fff;cursor:pointer;font-size:13px;";
        btn.onclick = () => selectDeity(item);
        listEl.appendChild(btn);
      });
    }

    searchInput.addEventListener("input", () => renderDeities(searchInput.value));
    renderDeities("");

    wrap.querySelector("#sendArziBtn").onclick = () => {
      const txt = textArea.value.trim();
      if (!txt) return;
      const src = createDeityAvatarDataUrl(currentDeity);
      cardImg.src = src;
      cardDeity.textContent = currentDeity.name;
      cardArziText.innerHTML = escapeHtml(txt);
      replyEl.textContent = pickAutoBlessing(txt);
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
