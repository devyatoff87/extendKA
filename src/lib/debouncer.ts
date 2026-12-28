export const debouncer = (
  callback: (...args: any) => void,
  wait: number = 333,
) => {
  let timeoutId = null as any;
  return (...args: any) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      callback(...args);
    }, wait);
  };
};
