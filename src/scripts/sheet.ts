const root = document.documentElement;
const animate = root.dataset.animate === "true";

function initReveals() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
  const viewTimeline = typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
  if (!animate || viewTimeline) return;
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }
  nodes.forEach((node) => node.classList.add("reveal-pending"));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const heading = (entry.target as HTMLElement).querySelector<HTMLElement>("[data-reveal]");
        heading?.classList.remove("reveal-pending");
        heading?.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.3 },
  );
  nodes.forEach((node) => {
    const target = node.closest("header") ?? node;
    observer.observe(target);
  });
}

function initSheet() {
  const links = document.querySelectorAll<HTMLAnchorElement>("[data-sheet-link]");
  const sections = document.querySelectorAll<HTMLElement>("[data-sheet]");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = (visible.target as HTMLElement).dataset.sheet;
      links.forEach((link) => {
        if (link.dataset.sheetLink === id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-20% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
  );
  sections.forEach((section) => observer.observe(section));
}

function initMagnetic() {
  if (!animate || window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((zone) => {
    const button = zone.querySelector<HTMLElement>(".btn");
    if (!button) return;
    zone.addEventListener("pointermove", (event) => {
      const rect = zone.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.28;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.4;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    const reset = () => {
      button.style.transform = "";
    };
    zone.addEventListener("pointerleave", reset);
    zone.addEventListener("blur", reset);
  });
}

function initCopy() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    const label = button.querySelector<HTMLElement>("[data-copy-label]");
    const status = button.querySelector<HTMLElement>("[data-copy-status]");
    const idle = label?.textContent ?? "Copy email";
    let timer = 0;
    button.addEventListener("click", async () => {
      const value = button.dataset.copy ?? "";
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        if (status) status.textContent = "Could not copy. Select the address instead.";
        return;
      }
      button.dataset.state = "copied";
      if (label) label.textContent = "Copied";
      if (status) status.textContent = "Email copied.";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete button.dataset.state;
        if (label) label.textContent = idle;
        if (status) status.textContent = "";
      }, 1800);
    });
  });
}

function initTheme() {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const paint = (theme: string) => {
    root.dataset.theme = theme;
    button?.setAttribute("aria-pressed", String(theme === "dark"));
    button?.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (themeColor) themeColor.content = theme === "dark" ? "#0A0A0A" : "#FAFAF8";
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const commit = (theme: string) => {
    paint(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* private mode */
    }
  };
  paint(root.dataset.theme === "dark" ? "dark" : "light");
  button?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (reducedMotion.matches) {
      commit(next);
      return;
    }
    if (typeof document.startViewTransition === "function") {
      root.dataset.transition = "theme";
      const transition = document.startViewTransition(() => commit(next));
      transition.finished.finally(() => {
        delete root.dataset.transition;
      });
      return;
    }
    root.classList.add("theme-changing");
    commit(next);
    window.setTimeout(() => root.classList.remove("theme-changing"), 220);
  });
}

initReveals();
initSheet();
initMagnetic();
initCopy();
initTheme();
