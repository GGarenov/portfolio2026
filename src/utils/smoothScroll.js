// Smooth scrolling done in JavaScript, so it looks the same in every browser.
// The CSS `scroll-behavior: smooth` turns into an instant jump in Chrome when
// the operating system's animation effects are switched off.

let frame = 0;

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function navbarOffset() {
  const navbar = document.querySelector(".navbar");
  return navbar ? navbar.getBoundingClientRect().height : 0;
}

function stopOnUserScroll(cancel) {
  const events = ["wheel", "touchstart", "keydown"];
  const handler = () => cancel();
  events.forEach((e) => window.addEventListener(e, handler, { passive: true, once: true }));
  return () => events.forEach((e) => window.removeEventListener(e, handler));
}

export function smoothScrollToId(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const start = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const end = Math.min(
    maxScroll,
    Math.max(0, target.getBoundingClientRect().top + start - navbarOffset()),
  );
  const distance = end - start;
  if (Math.abs(distance) < 2) return;

  // Longer distances take a bit longer, but never feel slow.
  const duration = Math.min(1000, Math.max(450, Math.abs(distance) * 0.35));
  const startTime = performance.now();

  cancelAnimationFrame(frame);
  let cancelled = false;
  const removeListeners = stopOnUserScroll(() => {
    cancelled = true;
    cancelAnimationFrame(frame);
  });

  const step = (now) => {
    if (cancelled) return;
    const progress = Math.min(1, (now - startTime) / duration);
    // "instant": each frame is one step of our own animation. Without it, the
    // CSS `scroll-behavior: smooth` on <html> would smooth every step again.
    window.scrollTo({
      top: start + distance * easeInOutCubic(progress),
      behavior: "instant",
    });
    if (progress < 1) {
      frame = requestAnimationFrame(step);
    } else {
      removeListeners();
      history.replaceState(null, "", `#${id}`);
    }
  };

  frame = requestAnimationFrame(step);
}

// Click handler for links like <a href="#projects">.
export function handleAnchorClick(event) {
  const href = event.currentTarget.getAttribute("href");
  if (!href || !href.startsWith("#")) return;
  event.preventDefault();
  // Wait one frame so a mobile menu that closes on click is gone before measuring.
  requestAnimationFrame(() => smoothScrollToId(href.slice(1)));
}
