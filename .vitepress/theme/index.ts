import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DocTabs from './components/DocTabs.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DocTabs', DocTabs)
  }
} satisfies Theme
