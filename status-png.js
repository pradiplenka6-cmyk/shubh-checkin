(function () {
  async function exportStatusCardPng() {
    const box = document.querySelector(".status-frame");
    if (!box) {
      alert("Status box nahi mila");
      return;
    }

    if (typeof html2canvas !== "function") {
      alert("html2canvas load nahi hua");
      return;
    }

    try {
      const canvas = await html2canvas(box, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#1a1030"
      });

      const dataUrl = canvas.toDataURL("image/png");

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.download = "shubh-status.png";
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
  }

  function bindStatusButton() {
    const btn = document.getElementById("saveStatusPngBtn");
    if (!btn || btn.dataset.statusPngBound === "1") return;
    btn.dataset.statusPngBound = "1";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      exportStatusCardPng();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindStatusButton);
  } else {
    bindStatusButton();
  }
})();
