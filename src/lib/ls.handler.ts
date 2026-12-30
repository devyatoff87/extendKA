export function setLS(key: string, value: string) {
  value.trim().length > 0 && localStorage.setItem(key, value);
  value.trim().length < 1 && localStorage.removeItem(key);
  return { key, value };
}

export function getLS(key: string) {
  if (!key.trim()) return;

  const mayBeLS = localStorage.getItem(key);
  if (mayBeLS) return mayBeLS;

  return null;
}
