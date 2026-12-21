import { cpSync, globSync, readdirSync } from 'node:fs'
import translate from '../translate.json' with { type: 'json' }

process.env.VITE_EXTRA_EXTENSIONS = 'docx,pptx,xlsx'

const list = (dir) => readdirSync(dir).filter((name) => /^\d/.test(name))

export default {
  title: 'Tutorial',
  base: '/tutorial/',
  head: [['script', {}, `
    const theme = new URLSearchParams(location.search).get('theme')
    if (theme) localStorage.setItem('vitepress-theme-appearance', theme)
  `]],
  srcExclude: ['README.md', 'AGENTS.md'],
  themeConfig: {
    editLink: {
      pattern: process.env.EDIT_LINK_PATTERN,
      text: 'Edit this page on GitHub'
    },
    sidebar: Object.keys(translate).map((locale) => ({
      text: locale,
      collapsed: true,
      items: list(locale).map((chapter) => ({
        text: chapter,
        collapsed: true,
        items: list(`${locale}/${chapter}`).map((lesson) => ({
          text: lesson,
          link: `/${locale}/${chapter}/${lesson}`
        }))
      }))
    }))
  },
  buildEnd({ outDir }) {
    for (const dir of globSync('*/*/sample-files')) {
      cpSync(dir, `${outDir}/${dir}`, { recursive: true })
    }
  }
}
