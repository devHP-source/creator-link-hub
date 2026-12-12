import { createElement, Fragment } from 'react';

// Fills {name} placeholders of a translated text with React elements (e.g. links inside a
// sentence), so each language keeps its own word order. Unknown placeholders stay visible.
export function formatRich(text, elements) {
  return text.split(/(\{\w+\})/).map((part, index) => {
    const name = part.match(/^\{(\w+)\}$/)?.[1];
    const content = name && Object.hasOwn(elements, name) ? elements[name] : part;
    return createElement(Fragment, { key: index }, content);
  });
}
