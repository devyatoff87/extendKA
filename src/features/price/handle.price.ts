import { debouncer } from "@/lib/debouncer";
import { getLS, removeLS, setLS } from "@/lib/ls.handler";
import { getPrice } from "./get.price";

export function handlePrice(elements: NodeListOf<HTMLElement>): void {
  const minPriceInput = document.querySelector<HTMLInputElement>("#price-min");
  const maxPriceInput = document.querySelector<HTMLInputElement>("#price-max");
  const clearButton = document.querySelector<HTMLButtonElement>(
    "#clear-price-button",
  );
  if (!minPriceInput || !maxPriceInput) return;
  const minEl = minPriceInput;
  const maxEl = maxPriceInput;

  function initFunc() {
    let min = getLS("min-price");
    let max = getLS("max-price");

    min && (minEl.value = min);
    max && (maxEl.value = max);

    applyFilter();
  }
  initFunc();

  function disableButton() {
    if (minEl.value.trim() === "" && maxEl.value.trim() === "") {
      clearButton?.setAttribute("disabled", "true");
    } else {
      clearButton?.removeAttribute("disabled");
    }
  }

  disableButton();

  function applyFilter(): void {
    disableButton();
    const minString = minEl!.value.trim();
    const maxString = maxPriceInput!.value.trim();

    setLS("min-price", minString.toString());
    setLS("max-price", maxString.toString());

    const min = Number(minString) || 0;
    const max = Number(maxString) || Infinity;

    elements.forEach((elm) => {
      const price = getPrice(elm);
      if (price === null) {
        elm.closest("li")!.style.display = "";
      } else if (price) {
        const visible = price >= min && price <= max;
        const li = elm.closest("li");

        if (li) li.style.display = visible ? "" : "none";
      }
    });
  }

  function applyClear() {
    minPriceInput!.value = "";
    maxPriceInput!.value = "";
    removeLS("min-price");
    removeLS("max-price");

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
