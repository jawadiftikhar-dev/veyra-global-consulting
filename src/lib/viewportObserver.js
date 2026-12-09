/**
 * Shares IntersectionObserver instances across components so a page with
 * dozens of reveal/counter elements does not create dozens of observers.
 */
const registry = new Map();

function getObserver(options) {
  const key = JSON.stringify(options);
  if (registry.has(key)) return registry.get(key);
  const callbacks = new WeakMap();
  const entry = { callbacks, observer: null };
  entry.observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const callback = callbacks.get(entry.target);
        if (callback) {
          callback();
          callbacks.delete(entry.target);
          entry.target && registry.get(key)?.observer.unobserve(entry.target);
        }
      });
    },
    options,
  );
  registry.set(key, entry);
  return entry;
}

export function observeOnce(element, callback, options = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }) {
  if (typeof IntersectionObserver === 'undefined' || !element) {
    callback();
    return () => {};
  }
  const entry = getObserver(options);
  entry.callbacks.set(element, callback);
  entry.observer.observe(element);
  return () => {
    entry.callbacks.delete(element);
    entry.observer.unobserve(element);
  };
}
