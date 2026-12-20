/**
 * v-reveal — 滚动进入视口时触发一次淡入上浮动效。
 * 用法：v-reveal 或 v-reveal="120"（延迟 ms）。
 * 尊重 prefers-reduced-motion。
 */

let observer = null;
let prefersReduced = false;

function ensureObserver() {
  if (observer) return observer;
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    prefersReduced = true;
    return null;
  }
  prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  return observer;
}

function apply(el, binding) {
  const delay = typeof binding.value === 'number' ? binding.value : 0;
  if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`);
  const io = ensureObserver();
  if (!io) {
    el.classList.add('reveal', 'is-in');
    return;
  }
  if (el.classList.contains('is-in')) return;
  el.classList.add('reveal');
  io.observe(el);
}

export const reveal = {
  mounted(el, binding) {
    apply(el, binding);
  },
  updated(el, binding) {
    if (!el.classList.contains('is-in')) apply(el, binding);
  },
  unmounted(el) {
    if (observer) observer.unobserve(el);
  },
};
