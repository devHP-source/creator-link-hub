const modules = import.meta.glob('./*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const iconUrls = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.slice('./'.length, -'.svg'.length), url]),
);

// Returns null when no SVG with that name exists.
export function getIconUrl(name) {
  return iconUrls[name] ?? null;
}
