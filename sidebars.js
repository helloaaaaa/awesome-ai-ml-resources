/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  resourcesSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['intro'],
    },
    {
      type: 'category',
      label: 'Learning Resources',
      items: [
        'books',
        'interviews',
        'newsletters',
        'projects',
      ],
    },
  ],
};

module.exports = sidebars;