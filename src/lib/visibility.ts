/** Calls onChange(true) only while the element is on screen and the tab is visible. */
export function watchVisibility(el: Element, onChange: (visible: boolean) => void) {
  let onScreen = false;
  const emit = () => onChange(onScreen && !document.hidden);
  const observer = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    emit();
  });
  observer.observe(el);
  document.addEventListener("visibilitychange", emit);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", emit);
  };
}
