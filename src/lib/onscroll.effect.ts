export function onScrollEffect(
  scrollAmount: number = 200,
  element: HTMLElement,
): void {
  if (!element) return;

  const onScroll = () => {
    if (window.scrollY > scrollAmount) {
      element.classList.add("is-active");
    } else {
      element.classList.remove("is-active");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
}
