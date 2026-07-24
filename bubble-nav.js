(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".subject-bubble").forEach((bubble) => {
    bubble.addEventListener("click", (event) => {
      if (reduceMotion || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      bubble.classList.add("is-entering");

      window.setTimeout(() => {
        window.location.href = bubble.href;
      }, 320);
    });
  });

  const toc = document.querySelector("#TOC");
  const widget = document.createElement("aside");
  widget.className = "reading-widget";
  widget.setAttribute("aria-label", "Reading progress and page contents");
  widget.innerHTML = `
    <button class="reading-progress-ring" type="button" aria-label="読書進捗と目次">
      <span class="reading-progress-label">0%</span>
    </button>
    <div class="reading-panel">
      <div class="reading-panel-title">On this page</div>
      <div class="reading-panel-toc"></div>
    </div>
  `;

  const panelToc = widget.querySelector(".reading-panel-toc");
  if (toc) {
    panelToc.appendChild(toc.cloneNode(true));
    document.body.classList.add("has-reading-widget");
  } else {
    panelToc.innerHTML = '<p class="reading-empty">見出しはまだありません。</p>';
  }

  document.body.appendChild(widget);

  const ring = widget.querySelector(".reading-progress-ring");
  const label = widget.querySelector(".reading-progress-label");

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));

    ring.style.setProperty("--read-progress", `${progress}%`);
    label.textContent = `${progress}%`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
})();
