import { visit } from 'unist-util-visit';

const element = (tagName, className, children) => ({
  type: 'element',
  tagName,
  properties: { className: [className] },
  children,
});

// Preserve the original MDX table for Markdown readers, including inline badges.
export default function rehypeFilmShelf() {
  return (tree, file) => {
    if (!/\/share\/movie\/(index|p\d+)\.mdx$/.test(file.path)) return;
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'table') return;
      const body = node.children.find((child) => child.tagName === 'tbody');
      const rows = body?.children.filter((child) => child.tagName === 'tr');
      if (!rows?.length) return;
      const cards = [];
      for (const row of rows) {
        const [film, note] = row.children.filter((child) => child.tagName === 'td');
        const poster = film?.children.find((child) => child.tagName === 'img');
        const title = film?.children[0];
        // Leave unfamiliar tables intact.
        if (!poster || !note || title?.type !== 'text') return;
        const aliases = film.children.slice(1).filter((child) => child !== poster);
        const isBreak = (child) =>
          child?.tagName === 'br' ||
          child?.name === 'br' ||
          (child?.type === 'text' && !child.value.trim());
        while (isBreak(aliases[0])) aliases.shift();
        while (isBreak(aliases.at(-1))) aliases.pop();
        poster.properties.alt ||= title.value.trim() + '海报';
        cards.push(
          element('article', 'film', [
            element('div', 'poster', [poster]),
            element('div', 'film-copy', [
              element('strong', 'film-title', [title]),
              element('div', 'aliases', aliases),
              element('div', 'film-note', note.children),
            ]),
          ]),
        );
      }
      Object.assign(node, element('div', 'film-shelf', cards));
    });
  };
}
