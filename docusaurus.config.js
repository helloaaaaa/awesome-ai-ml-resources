// @ts-check
const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Awesome AI/ML Resources',
  tagline: 'Free resources and roadmap to learn Machine Learning and Artificial Intelligence in 2025',
  favicon: 'img/favicon.ico',

  url: 'https://armankhondker.github.io',
  baseUrl: '/awesome-ai-ml-resources/',

  organizationName: 'armankhondker',
  projectName: 'awesome-ai-ml-resources',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/armankhondker/awesome-ai-ml-resources/tree/main/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/awesome-ai-ml-resources.png',
      navbar: {
        title: 'Awesome AI/ML',
        logo: {
          alt: 'Awesome AI/ML Resources Logo',
          src: 'img/awesome-ai-ml-resources.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'resourcesSidebar',
            position: 'left',
            label: 'Resources',
          },
          {
            href: 'https://github.com/armankhondker/awesome-ai-ml-resources',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Resources',
            items: [
              {
                label: 'Books',
                to: '/docs/books',
              },
              {
                label: 'Projects',
                to: '/docs/projects',
              },
              {
                label: 'Interviews',
                to: '/docs/interviews',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Newsletter',
                href: 'https://www.aimlengineer.io/',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/armankhondker/awesome-ai-ml-resources',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Awesome AI/ML Resources. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
