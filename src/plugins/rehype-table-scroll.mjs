import { visit } from 'unist-util-visit';

/**
 * Wrap Markdown tables in a horizontal scroll container.
 * This lets the table keep native table layout (and fill the reading column)
 * while wide tables can still scroll sideways on narrow screens.
 */
export default function rehypeTableScroll() {
  return (tree) => {
    const tables = [];
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || typeof index !== 'number') return;
      tables.push({ node, index, parent });
    });

    for (const { node, index, parent } of tables) {
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'], tabIndex: 0 },
        children: [node],
      };
    }
  };
}
