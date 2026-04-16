const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("dumuux-theme");

if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("dumuux-theme", nextTheme);
});

const counters = document.querySelectorAll("[data-count]");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function animateCounter(element) {
  const target = Number(element.getAttribute("data-count"));
  if (!target) {
    element.textContent = "0";
    return;
  }

  const duration = prefersReducedMotion ? 0 : 1200;
  const start = performance.now();
  const startValue = 0;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.round(startValue + (target - startValue) * progress);
    element.textContent = value.toString();
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  if (duration === 0) {
    element.textContent = target.toString();
    return;
  }

  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => observer.observe(counter));