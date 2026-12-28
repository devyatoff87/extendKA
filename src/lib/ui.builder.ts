type createComponent = {
  tagName: string;
  content?: string;
  parentElm: HTMLElement;
  attributes?: Record<string, string>[];
};

export function createComponent({
  tagName,
  content,
  parentElm,
  attributes,
}: createComponent) {
  const component = document.createElement(tagName);
  if (content) component.textContent = String(content);

  attributes &&
    attributes.forEach((attr) => {
      const key = Object.keys(attr)[0];
      const value = Object.values(attr)[0];
      component.setAttribute(key, value);
    });

  parentElm.insertAdjacentElement("afterbegin", component);
}
