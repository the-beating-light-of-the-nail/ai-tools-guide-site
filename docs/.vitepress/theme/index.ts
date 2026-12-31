import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Mermaid from 'vitepress-plugin-mermaid/Mermaid.vue'
import HubCopy from './HubCopy.vue'
import HubSearch from './HubSearch.vue'
import HubFilter from './HubFilter.vue'
import './hub.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Mermaid', Mermaid)
    app.component('HubCopy', HubCopy)
    app.component('HubSearch', HubSearch)
    app.component('HubFilter', HubFilter)
  },
} satisfies Theme
