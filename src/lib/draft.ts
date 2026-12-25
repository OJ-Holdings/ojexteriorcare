// What someone has typed so far. It stays in this tab, on their own device, so looking at the Privacy
// page or going back doesn't lose it, and it's cleared once the request is sent. The text consent box
// is never kept: that one they tick fresh.

export function readDraft<T extends object>(key: string): Partial<T> {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

export function keepDraft(key: string, value: object | null) {
  try {
    if (value) sessionStorage.setItem(key, JSON.stringify(value));
    else sessionStorage.removeItem(key);
  } catch {
    // no storage here, so nothing is kept
  }
}
