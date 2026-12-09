const modules = import.meta.glob('./*.svg', { 
  eager: true, 
  query: '?url', 
  import: 'default' 
});

/** @type {Record<string, string>} */
const iconUrls = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.slice('./'.length, -'.svg'.length), url]),
);

/**
 * @param {string} name - Icon name from site.js.
 * @returns {string | null} URL of the SVG, or null if no such icon exists.
 */
export function getIconUrl(name) {
  return iconUrls[name] ?? null;
}
