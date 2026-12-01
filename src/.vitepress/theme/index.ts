import { defineAsyncComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './aimaira.css'
import './univers.css'
//@ts-ignore
import Mermaid from './Mermaid.vue';
//@ts-ignore
import ReleaseNotesLink from './ReleaseNotesLink.vue';
//@ts-ignore
import ApiConsole from './ApiConsole.vue';
//@ts-ignore
import UniversBar from './UniversBar.vue';
//@ts-ignore
import ReferenceIndex from './ReferenceIndex.vue';
// Barre de relecture : serveur de dev seulement, absente du site publié.
//@ts-ignore
const CommentToolbar = import.meta.env.DEV ? defineAsyncComponent(() => import('./CommentToolbar.vue')) : null;
export default {
  ...DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(UniversBar),
      'doc-after': () => h(ReleaseNotesLink),
      'nav-bar-content-after': () => h(ApiConsole),
      'layout-bottom': () => (CommentToolbar ? h(CommentToolbar) : null),
    })
  },
  enhanceApp({ app }) {
    app.component('Mermaid', Mermaid);
    app.component('ReferenceIndex', ReferenceIndex);
  },
}
