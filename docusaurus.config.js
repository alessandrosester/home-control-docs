// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Home Control',
  tagline: 'La guida per chi vive la casa e per chi la installa',
  favicon: 'img/favicon.png',

  url: 'https://alessandrosester.github.io',
  baseUrl: '/home-control-docs/',

  organizationName: 'alessandrosester',
  projectName: 'home-control-docs',

  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},

  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'fr', 'es', 'de'],
    localeConfigs: {
      it: {label: 'Italiano', htmlLang: 'it-IT'},
      en: {label: 'English', htmlLang: 'en-GB'},
      fr: {label: 'Français', htmlLang: 'fr-FR'},
      es: {label: 'Español', htmlLang: 'es-ES'},
      de: {label: 'Deutsch', htmlLang: 'de-DE'},
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['it', 'en', 'fr', 'es', 'de'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.png',
      colorMode: {defaultMode: 'dark', respectPrefersColorScheme: false},
      navbar: {
        title: 'Home Control',
        logo: {alt: 'Home Control', src: 'img/logo.png'},
        items: [
          {type: 'docSidebar', sidebarId: 'wikiSidebar', position: 'left', label: 'Wiki'},
          {to: '/docs/primi-passi/panoramica', label: 'Primi passi', position: 'left'},
          {to: '/docs/plugin/panoramica', label: 'Plugin', position: 'left'},
          {to: '/docs/android/panoramica', label: 'Android', position: 'left'},
          {label: 'Contatti', href: 'mailto:alessandro.sester@gmail.com', position: 'right'},
          {type: 'localeDropdown', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Guida',
            items: [
              {label: 'Introduzione', to: '/docs/intro'},
              {label: 'Primi passi', to: '/docs/primi-passi/panoramica'},
              {label: 'Plugin e integrazioni', to: '/docs/plugin/panoramica'},
            ],
          },
          {
            title: 'Aiuto',
            items: [
              {label: 'Risoluzione problemi', to: '/docs/aiuto/risoluzione-problemi'},
              {label: 'Domande frequenti', to: '/docs/aiuto/faq'},
              {label: 'Glossario', to: '/docs/aiuto/glossario'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Alessandro Sester. Documentazione utente Home Control.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
