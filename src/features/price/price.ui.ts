import { createComponent } from "@/lib/ui.builder";
export function priceUI() {
  createComponent({
    tagName: "div",
    parentElm: document.querySelector("main div")!,
    attributes: [
      { class: "price-filter-container" },
      { id: "price-filter-container" },
    ],
  });
  createComponent({
    tagName: "input",
    parentElm: document.querySelector("#price-filter-container")!,
    attributes: [
      { type: "text" },
      { class: "price-filter-input" },
      { id: "price-max" },
      { placeholder: "price-max" },
    ],
  });
  createComponent({
    tagName: "input",
    parentElm: document.querySelector("#price-filter-container")!,
    attributes: [
      { type: "text" },
      { class: "price-filter-input" },
      { id: "price-min" },
      { placeholder: "price-min" },
    ],
  });

  createComponent({
    tagName: "button",
    parentElm: document.querySelector("#price-filter-container")!,
    content: "Clear",
    attributes: [
      { class: "clear-price-button" },
      { id: "clear-price-button" },
      { placeholder: "price-max" },
    ],
  });
  createComponent({
    tagName: "a",
    parentElm: document.querySelector("body")!,
    attributes: [
      { class: "back-to-top" },
      { id: "back-to-top" },
      { href: "#" },
    ],
  });
  createComponent({
    tagName: "div",
    content: "to top",
    parentElm: document.querySelector("#back-to-top")!,
    attributes: [{ class: "inner" }],
  });
}
