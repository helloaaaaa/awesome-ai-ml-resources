// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  resourcesSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['introduction'],
    },
    {
      type: 'category',
      label: 'Resources',
      items: ['books', 'projects', 'interviews', 'newsletters'],
    },
  ],
};

module.exports = sidebars;
