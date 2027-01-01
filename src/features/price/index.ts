import { handlePrice } from "./handle.price";
import { priceFilterUI } from "./price.ui";

export function priceFilter() {
  const articles = document.querySelectorAll<HTMLElement>("article");

  priceFilterUI();

  if (articles.length < 1) return;

  handlePrice(articles);
}
