export function getPrice(component: HTMLElement) {
  try {
    for (const el of component.querySelectorAll("*")) {
      if (el.children.length > 0) continue;
      const text = el.textContent?.trim() ?? "";
      if (text.includes("€")) {
        return Number(text.replace(/[^\d]/g, ""));
      } else {
        return 0;
      }
    }
  } catch (err) {
    console.log(err);
  }
}
