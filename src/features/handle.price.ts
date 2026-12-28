import { getPrice } from "./price/get.price";
console.log(123);
export function handlePrice(elements: NodeListOf<HTMLElement>) {
  const minPriceInput = document.querySelector(
    "#price-min",
  ) as HTMLInputElement | null;
  const maxPriceInput = document.querySelector(
    "#price-max",
  ) as HTMLInputElement | null;

  const clearButton = document.querySelector(
    "#clear-price-button",
  ) as HTMLButtonElement | null;

  function priceInputHandler(e: any, clear = false) {
    e.preventDefault();

    const min = Number(Number(minPriceInput!.value));
    const max = Number(Number(maxPriceInput!.value));

    elements.forEach((elm) => {
      if (clear) {
        minPriceInput!.value = "";
        maxPriceInput!.value = "";
        elm.closest("li")!.style.display = "block";
      } else {
        const price = getPrice(elm) as number;

        const visible = price >= min && price <= max;
        elm.closest("li")!.style.display = visible ? "" : "none";
      }
    });
  }

  minPriceInput?.addEventListener("input", priceInputHandler);
  maxPriceInput?.addEventListener("input", priceInputHandler);
  clearButton?.addEventListener("click", (e) => {
    priceInputHandler(e, true);
  });
}
