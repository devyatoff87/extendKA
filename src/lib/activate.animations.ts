import { onScrollEffect } from "./onscroll.effect";

export function activateAnimations() {
  onScrollEffect(500, document.querySelector(".price-filter-container")!);
  onScrollEffect(1000, document.querySelector(".back-to-top")!);
  document.querySelector("html")!.style.scrollBehavior = "smooth";
}
