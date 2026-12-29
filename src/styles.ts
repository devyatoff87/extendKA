export const css = `
  .price-filter-container {
    padding: 16px;
    border: 1px solid rgb(210, 210, 210);
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  .price-filter-input {
    padding: 4px;
    border: 1px solid rgb(210, 210, 210);
    outline: none;
    border-radius: 3px;
  }

  .price-filter-input:focus-visible {
    border: 1px solid rgb(122, 122, 122);
  }

  .clear-price-button {
    padding: 10px 20px;
    background: rgb(243, 243, 243);
    border: none;
    transition: 0.15s;
    border-radius: 3px;
    border: 1px solid rgb(210, 210, 210);
  }

  .clear-price-button:hover {
    cursor: pointer;
    background: rgb(223, 223, 223);
  }

  .clear-price-button:disabled {
    background: rgb(255, 255, 255);
  }

  .clear-price-button:disabled:hover {
    background: rgb(255, 255, 255);
    cursor: default;
  }
`;
