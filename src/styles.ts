export const css = `
  .price-filter-container {
    padding: 16px;
    border: 1px solid;
    border-top-color: rgb(221, 219, 213);
    border-right-color: rgb(221, 219, 213);
    border-bottom-color: rgb(221, 219, 213);
    border-left-color: rgb(221, 219, 213);
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    border-radius: 4px;
    background: #b5e941;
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
    padding: 0 16px;
    background: #326916;
    transition: 0.15s;
    border-radius: 100px;
    border: 1px solid rgb(223, 223, 223);
    font-weight: bold;
    color: white;
    height: 34px;
  }

  .clear-price-button:hover {
    cursor: pointer;
    background: #609f28;
  }

  .clear-price-button:disabled {
    background: #b5e941;
  }

  .clear-price-button:disabled:hover {
    background: #b5e941;
    cursor: default;
  }
`;
