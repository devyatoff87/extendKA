import { createComponent } from "../lib/create.component";

export function backToTopUI() {
  const b2tContainer = createComponent({
    tagName: "a",
    parentElm: document.body,
    attributes: [
      { class: "back-to-top" },
      { id: "back-to-top" },
      { href: "#" },
    ],
  });
  createComponent({
    tagName: "div",
    content: "to top",
    parentElm: b2tContainer,
    attributes: [{ class: "inner" }],
  });
}
