// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    {
      type: 'category',
      label: 'Começar',
      collapsed: false,
      items: ['intro', 'demonstracao', 'criar-captcha'],
    },
    {
      type: 'category',
      label: 'Funcionalidades',
      items: ['contas', 'tipos-de-captcha', 'gerir-captchas', 'imagens', 'comunidade'],
    },
    {
      type: 'category',
      label: 'Para programadores',
      items: ['arquitetura', 'base-de-dados', 'testes', 'fluxo-git'],
    },
    {
      type: 'category',
      label: 'Projeto',
      items: ['about', 'percurso', 'faq', 'roadmap'],
    },
  ],
};

export default sidebars;
