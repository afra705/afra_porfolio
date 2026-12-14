/** Scroll to a home section by id, or to the top for "home". */
export function scrollToId(id: string): void {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** True when the value is an absolute http(s) URL. */
export function isExternal(url: string | null | undefined): url is string {
  return typeof url === "string" && /^https?:\/\//i.test(url);
}
