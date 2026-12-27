// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repoSite = 'https://github.com/Murtaaas/docussarus-ADC';
const repoApp = 'https://github.com/alexnoobpt/ADC-Capchas-GEN';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Captcha Maker',
  tagline: 'Cria, resolve e partilha os teus próprios CAPTCHAs, sem sair do terminal.',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  // GitHub Pages: https://murtaaas.github.io/docussarus-ADC/
  url: 'https://murtaaas.github.io',
  baseUrl: '/docussarus-ADC/',
  organizationName: 'Murtaaas',
  projectName: 'docussarus-ADC',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
  },

  markdown: {mermaid: true},
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: `${repoSite}/edit/dev/docusaurus-ADC-SITE/`,
        },
        blog: {
          blogTitle: 'Novidades',
          blogDescription: 'Novidades do projeto Captcha Maker',
          blogSidebarTitle: 'Publicações recentes',
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Captcha Maker',
        logo: {alt: 'Logótipo do Captcha Maker', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Documentação'},
          {to: '/empresa', label: 'A Empresa', position: 'left'},
          {to: '/blog', label: 'Novidades', position: 'left'},
          {href: repoApp, label: 'Código da aplicação', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Apresentação', to: '/docs/intro'},
              {label: 'Instalação', to: '/docs/demonstracao'},
              {label: 'Criar um CAPTCHA', to: '/docs/criar-captcha'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {label: 'A Empresa', to: '/empresa'},
              {label: 'Novidades', to: '/blog'},
              {label: 'Sobre o projeto', to: '/docs/about'},
            ],
          },
          {
            title: 'GitHub',
            items: [
              {label: 'Aplicação', href: repoApp},
              {label: 'Site', href: repoSite},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Equipa Captcha Maker. Projeto académico de Ambientes de Desenvolvimento Colaborativo, Universidade do Algarve.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'sql', 'python'],
      },
    }),
};

export default config;
