/** Sets <html lang> per route: the French page lives under /fr, everything else is English. */
export async function handle({ event, resolve }) {
  const lang = event.url.pathname === "/fr" || event.url.pathname.startsWith("/fr/") ? "fr" : "en";
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", lang),
  });
}
