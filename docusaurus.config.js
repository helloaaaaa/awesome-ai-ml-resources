/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Awesome AI/ML Resources',
  tagline: 'A curated list of awesome Artificial Intelligence and Machine Learning resources',
  favicon: 'img/favicon.ico',

  url: 'https://armankhondker.github.io',
  baseUrl: '/awesome-ai-ml-resources/',

  organizationName: 'armankhondker',
  projectName: 'awesome-ai-ml-resources',

  onBrokenLinks: 'warn',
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
          editUrl: 'https://github.com/armankhondker/awesome-ai-ml-resources/edit/main/',
          routeBasePath: '/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'AI/ML Resources',
        logo: {
          alt: 'AI/ML Resources Logo',
          src: 'img/logo.svg',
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
            title: 'Community',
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
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
      },
    }),
};

module.exports = config;