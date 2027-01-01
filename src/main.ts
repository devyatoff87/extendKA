import { priceFilter } from "./features/price";
import { activateAnimations } from "./lib/activate.animations";
import { css } from "./styles";
import { backToTopUI } from "./ui/to.top.ui";

const style = document.createElement("style");
(document.head || document.documentElement).appendChild(style);
style.textContent = css;

function main() {
  backToTopUI();
  priceFilter();

  activateAnimations();
}

main();
