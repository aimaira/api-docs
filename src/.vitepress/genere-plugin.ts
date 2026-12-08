import type { Plugin } from 'vite'

// Serveur de dev uniquement : les parties générées par npm run reference (entre les marqueurs reference:start / end
// et reference:index:start / end) sont entourées d'un bloc .reference-generee, et leurs titres portent un badge
// « Généré » (theme/aimaira.css). On voit ainsi ce qu'il ne faut pas modifier à la main. Le site publié n'en a rien.
const DEBUT = /<!-- reference:(index:)?start[^>]*-->/g
const FIN = /<!-- reference:(index:)?end -->/g

export default function genere(): Plugin {
  return {
    name: 'reference-generee',
    apply: 'serve',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.md') || !code.includes('<!-- reference:')) return null
      // Lignes vides autour des balises : le Markdown qu'elles entourent reste interprété.
      return code
        .replace(DEBUT, (_, index) => `<div class="reference-generee${index ? ' index' : ''}">\n`)
        .replace(FIN, '\n</div>')
    },
  }
}
