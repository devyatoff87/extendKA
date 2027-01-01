import { createComponent } from "@/lib/create.component";
export function priceFilterUI() {
  const mainDiv = document.querySelector<HTMLElement>("main div");
  console.warn("main div has been not found, price filter ui skipped");
  if (!mainDiv) return null;

  const container = createComponent({
    tagName: "div",
    parentElm: mainDiv,
    attributes: [
      { class: "price-filter-container" },
      { id: "price-filter-container" },
    ],
  });
  createComponent({
    tagName: "input",
    parentElm: container,
    attributes: [
      { type: "text" },
      { class: "price-filter-input" },
      { id: "price-max" },
      { placeholder: "price-max" },
    ],
  });
  createComponent({
    tagName: "input",
    parentElm: container,
    attributes: [
      { type: "text" },
      { class: "price-filter-input" },
      { id: "price-min" },
      { placeholder: "price-min" },
    ],
  });

  createComponent({
    tagName: "button",
    parentElm: container,
    content: "Clear",
    attributes: [{ class: "clear-price-button" }, { id: "clear-price-button" }],
  });
}
