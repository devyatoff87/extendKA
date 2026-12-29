import { debouncer } from "../../lib/debouncer";
import { getPrice } from "./get.price";

export function handlePrice(elements: NodeListOf<HTMLElement>): void {
  const minPriceInput = document.querySelector<HTMLInputElement>("#price-min");
  const maxPriceInput = document.querySelector<HTMLInputElement>("#price-max");
  const clearButton = document.querySelector<HTMLButtonElement>(
    "#clear-price-button",
  );
  if (!minPriceInput || !maxPriceInput) return;

  function disableButton() {
    if (
      minPriceInput!.value.trim() === "" &&
      maxPriceInput!.value.trim() === ""
    ) {
      clearButton?.setAttribute("disabled", "true");
    } else {
      clearButton?.removeAttribute("disabled");
    }
  }
  disableButton();

  function applyFilter(): void {
    disableButton();
    const min = Number(minPriceInput!.value) || 0;
    const max = Number(maxPriceInput!.value) || Infinity;
    elements.forEach((elm) => {
      const price = getPrice(elm);
      if (price) {
        const visible = price >= min && price <= max;
        const li = elm.closest("li");
        if (li) li.style.display = visible ? "" : "none";
      }
    });
  }

  function applyClear() {
    minPriceInput!.value = "";
    maxPriceInput!.value = "";
    disableButton();

    elements.forEach((elm) => {
      const li = elm.closest("li");
      if (li) li.style.display = "";
    });
  }

  const debouncedFilter = debouncer(applyFilter, 400);

  minPriceInput.addEventListener("input", debouncedFilter);
  maxPriceInput.addEventListener("input", debouncedFilter);

  clearButton?.addEventListener("click", applyClear);
}
