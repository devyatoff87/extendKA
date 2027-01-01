export const css = `
   body {
  --c-border: rgb(221, 219, 213);
  --c-accent: rgb(181, 233, 65);
  --c-accent-transparent: rgb(181 233 65 / 96%);
  --c-button: rgb(50, 105, 22);
  --c-button-hover: rgb(96, 159, 40);
  --c-input-border: rgb(210, 210, 210);
  --c-input-focus: rgb(122, 122, 122);
  --c-button-border: rgb(223, 223, 223);
  --c-text: rgb(255, 255, 255);
  --shad-1: 0 4px 12px rgba(0, 0, 0, 0.15);

  .price-filter-container {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    padding: 16px;
    border: 1px solid var(--c-border);
    border-radius: 4px;
    background: var(--c-accent);
    position: sticky;
    top: 0;
    z-index: 10;
    transition: 0.2s;
  }

  .price-filter-container.is-active {
    box-shadow: var(--shad-1);
    transform: translateY(4px);
    padding: 8px;
    background: var(--c-accent-transparent);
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

  .back-to-top {
    position: fixed;
    bottom: 48px;
    right: -224px;
    transition: 1s;
    text-decoration: none;
    z-index: 99999;
  }

  .back-to-top.is-active {
    right: 24px;
  }

  .back-to-top .inner {
    transition: 0.15s;
    background: rgb(50, 105, 22);
    padding: 12px;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    box-shadow: var(--shad-1);
  }
  .back-to-top .inner:hover {
    background: rgb(96, 159, 40);
  }
}

`;
