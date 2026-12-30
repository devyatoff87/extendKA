import { handlePrice } from "./features/price/handle.price";
import { priceUI } from "./features/price/price.ui";
import { css } from "./styles";

const style = document.createElement("style");
style.textContent = css;
(document.head || document.documentElement).appendChild(style);

function main() {
  const articles = document.querySelectorAll("article");
  priceUI();
  handlePrice(articles);
}

try {
  main();
} catch (error) {
  console.error(error);
}
