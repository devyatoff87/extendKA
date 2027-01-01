import { handlePrice } from "./features/price/handle.price";
import { priceUI } from "./features/price/price.ui";
import { activateAnimations } from "./lib/activate.animations";
import { css } from "./styles";

const style = document.createElement("style");
style.textContent = css;
(document.head || document.documentElement).appendChild(style);

function main() {
  const articles = document.querySelectorAll<HTMLElement>("article");

  if (articles.length < 1) return;

  priceUI();
  activateAnimations();
  handlePrice(articles);
}

try {
  main();
} catch (error) {
  console.error(error);
}
