<script setup lang="ts">
// Index de la page Référence. Sur grand écran, les univers se répartissent sur deux colonnes en maçonnerie, dans
// l'ordre de lecture : chaque univers va dans la colonne la moins haute (à gauche en cas d'égalité), ce qui se lit de
// gauche à droite puis de haut en bas ; le dernier suit le précédent. Les colonnes CSS (columns) rempliraient la première colonne avant la seconde.
// Sur petit écran, les univers restent l'un sous l'autre, dans le même ordre.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const conteneur = ref<HTMLElement | null>(null)
const ECART = 24
// Écart vertical minimal entre deux univers qui se suivent : le suivi de lecture de « Sur cette page » (VitePress)
// active le dernier titre passé sous le haut de la page, à 4 px près ; deux titres presque en face s'activeraient
// ensemble et le second l'emporterait.
const DECALAGE = 12
let observateur: ResizeObserver | null = null

function disposer() {
  const c = conteneur.value
  if (!c) return
  const blocs = [...c.querySelectorAll<HTMLElement>(':scope > .reference-index-univers')]
  for (const b of blocs) b.style.gridColumn = b.style.gridRow = ''
  if (getComputedStyle(c).display !== 'grid') return
  const hauteurs = [0, 0]
  let precedente = 0
  let debutPrecedent = -DECALAGE
  for (const [i, b] of blocs.entries()) {
    // Le dernier univers se place sous le précédent : il ne part pas seul en bas de l'autre colonne, qu'il ferait
    // dépasser de toute sa hauteur.
    const colonne = i > 0 && i === blocs.length - 1 ? precedente : hauteurs[1] < hauteurs[0] ? 1 : 0
    const debut = Math.max(hauteurs[colonne], debutPrecedent + DECALAGE)
    const hauteur = Math.ceil(b.getBoundingClientRect().height) + ECART
    b.style.gridColumn = String(colonne + 1)
    b.style.gridRow = `${debut + 1} / span ${hauteur}`
    hauteurs[colonne] = debut + hauteur
    precedente = colonne
    debutPrecedent = debut
  }
}

onMounted(() => {
  disposer()
  // Largeur de la page, polices chargées après coup : les hauteurs changent.
  observateur = new ResizeObserver(() => requestAnimationFrame(disposer))
  observateur.observe(conteneur.value!)
  document.fonts?.ready.then(disposer)
})
onBeforeUnmount(() => observateur?.disconnect())
</script>

<template>
  <div ref="conteneur" class="reference-index">
    <slot />
  </div>
</template>
