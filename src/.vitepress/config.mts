import Mermaid from './mermaid-plugin';
import Attrs from 'markdown-it-attrs';
import { defineConfig, MarkdownOptions } from 'vitepress'
import sidebar from './nav'
import commentaires from './commentaires-plugin'
import essayerProxy from './essayer-proxy-plugin'
import genere from './genere-plugin'
import { fileURLToPath } from 'node:url'

const markdownOptions: MarkdownOptions = {
    async config(md) {
        md.use(Attrs);

        await Mermaid(md);
    },
    lineNumbers: true,
    theme: {
        light: 'solarized-light',
        dark: 'dracula-soft',
    },
}

export default defineConfig({
    base: '/api-docs/',
    lang: 'fr-FR',
    title: 'API Documentation',
    description: 'La documentation de l’API publique d’AIMAIRA',
    lastUpdated: true,
    cleanUrls: true,
    markdown: markdownOptions,
    ignoreDeadLinks: true,
    vite: {
        plugins: [
            commentaires(fileURLToPath(new URL('../../commentaires.json', import.meta.url))),
            essayerProxy(),
            genere(),
            // Serveur de dev : les fichiers Markdown statiques (skills/…/SKILL.md) partent sans charset et Safari les lit
            // en Latin-1. GitHub Pages précise déjà utf-8.
            {
                name: 'markdown-statique-utf8',
                apply: 'serve',
                configureServer(server) {
                    server.middlewares.use((req, res, next) => {
                        if (/\/skills\/.+\.md(\?|$)/.test(req.url ?? '')) res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
                        next()
                    })
                },
            },
        ],
    },
    themeConfig: {
        search: {
            provider: 'local',
        },
        logo: '/img/logo.svg',
        outline: {
            label: 'Sur cette page',
            level: [2, 4],
        },
        lastUpdated: {
            text: 'Dernière modification le ',
            formatOptions: {
                dateStyle: 'full',
            },
        },
        sidebar: sidebar,
        docFooter: {
            prev: 'Page précédente',
            next: 'Page suivante',
        },
        footer: {
            message: '<a href="/api-docs/notes-de-version">Notes de version</a>',
            copyright: 'Copyright © 2022 – 2023 AIMAIRA',
        }
    }
})
