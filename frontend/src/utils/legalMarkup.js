// Parser for the legal texts in i18n/legal: a small Markdown subset, so the texts stay exactly
// as written. Block rules, one line each:
//   "# Text"         page title
//   "### Text"       section heading
//   "**Text**"       sub-heading (a line that is bold and nothing else)
//   "- Text"         list item (consecutive items form one list)
//   anything else    paragraph (every line is its own paragraph); empty lines only separate
// Inline: **bold**, `code`, http(s) URLs and email addresses become links.

const SUBHEADING_PATTERN = /^\*\*([^*]+)\*\*$/;
const INLINE_PATTERN =
  /\*\*([^*]+)\*\*|`([^`]+)`|(https?:\/\/[^\s]+)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const URL_TRAILING_PUNCTUATION = /[.,;:)]+$/;

// Blocks: { type: 'title' | 'heading' | 'subheading' | 'paragraph', text }
// or { type: 'list', items: [text] }.
export function parseLegalBlocks(source) {
  const blocks = [];
  let list = null;

  for (const line of source.split(/\r?\n/)) {
    if (line.startsWith('- ')) {
      if (!list) {
        list = { type: 'list', items: [] };
        blocks.push(list);
      }
      list.items.push(line.slice(2));
      continue;
    }

    list = null;
    if (line.trim() === '') continue;

    const subheading = line.match(SUBHEADING_PATTERN);
    if (line.startsWith('# ')) blocks.push({ type: 'title', text: line.slice(2) });
    else if (line.startsWith('### ')) blocks.push({ type: 'heading', text: line.slice(4) });
    else if (subheading) blocks.push({ type: 'subheading', text: subheading[1] });
    else blocks.push({ type: 'paragraph', text: line });
  }

  return blocks;
}

function linkToken(text, href, internalOrigins) {
  let path = null;
  try {
    const url = new URL(href);
    if (internalOrigins.includes(url.origin)) path = `${url.pathname}${url.search}${url.hash}`;
  } catch {
    // not a URL (mailto:)
  }
  return { type: 'link', text, href, path };
}

// Tokens: { type: 'text' | 'strong' | 'code', text } or { type: 'link', text, href, path }.
// path is set when the URL belongs to one of internalOrigins (an in-app link), else null.
export function parseLegalInline(text, internalOrigins = []) {
  const tokens = [];
  let lastIndex = 0;

  const pushText = (value) => {
    if (value) tokens.push({ type: 'text', text: value });
  };

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [whole, strong, code, url, email] = match;
    let consumed = whole;
    pushText(text.slice(lastIndex, match.index));

    if (strong !== undefined) tokens.push({ type: 'strong', text: strong });
    else if (code !== undefined) tokens.push({ type: 'code', text: code });
    else if (email !== undefined) tokens.push(linkToken(email, `mailto:${email}`, internalOrigins));
    else {
      // Sentence punctuation right after a URL is not part of it.
      consumed = url.replace(URL_TRAILING_PUNCTUATION, '');
      tokens.push(linkToken(consumed, consumed, internalOrigins));
    }

    lastIndex = match.index + consumed.length;
  }

  pushText(text.slice(lastIndex));
  return tokens;
}
