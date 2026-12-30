export function getPrice(component: HTMLElement): number | null {
  try {
    for (const el of component.querySelectorAll("*")) {
      let text = "";
      for (const node of el.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          text += node.textContent ?? "";
        }
      }
      text = text.trim();

      if (!text.includes("€")) continue;

      const digits = text.replace(/[^\d]/g, "");
      if (digits === "") continue;

      return Number(digits);
    }
  } catch (err) {
    console.error(err);
  }
  return null;
}
