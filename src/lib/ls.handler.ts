export function setLS(key: string, value: string) {
  value.trim().length > 0 && localStorage.setItem(key, value);
  return { key, value };
}

export function getLS(key: string) {
  if (!key.trim()) return;

  const mayBeLS = localStorage.getItem(key);
  if (mayBeLS) return mayBeLS;

  return null;
}

export function removeLS(key: string) {
  localStorage.removeItem(key);
}
