export const css = `
  .price-filter-container {
    --c-border: rgb(221, 219, 213);
    --c-accent: rgb(181, 233, 65);
    --c-button: rgb(50, 105, 22);
    --c-button-hover: rgb(96, 159, 40);
    --c-input-border: rgb(210, 210, 210);
    --c-input-focus: rgb(122, 122, 122);
    --c-button-border: rgb(223, 223, 223);
    --c-text: rgb(255, 255, 255);

    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    padding: 16px;
    border: 1px solid var(--c-border);
    border-radius: 4px;
    background: var(--c-accent);
  }

  .price-filter-input {
    padding: 4px;
    border: 1px solid var(--c-input-border);
    border-radius: 3px;
    outline: none;
  }

  .price-filter-input:focus-visible {
    border-color: var(--c-input-focus);
  }

  .clear-price-button {
    height: 34px;
    padding: 0 16px;
    border: 1px solid var(--c-button-border);
    border-radius: 100px;
    background: var(--c-button);
    color: var(--c-text);
    font-weight: bold;
    transition: 0.15s;
  }

  .clear-price-button:hover {
    background: var(--c-button-hover);
    cursor: pointer;
  }

  .clear-price-button:disabled {
    background: var(--c-accent);
  }

  .clear-price-button:disabled:hover {
    background: var(--c-accent);
    cursor: default;
  }
`;
