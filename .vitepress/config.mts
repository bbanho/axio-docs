import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'axio docs',
  description: 'Central de documentação dos projetos axio',
  lang: 'pt-BR',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md'],
  themeConfig: {
    nav: [
      { text: 'Início', link: '/' },
      { text: 'Ampla', link: '/ampla/' },
    ],
    sidebar: [
      {
        text: 'Projetos',
        items: [
          { text: 'Ampla', link: '/ampla/' },
        ],
      },
    ],
    search: { provider: 'local' },
  },
})