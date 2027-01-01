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
initTheme();
