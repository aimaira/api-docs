<script setup lang="ts">
// Univers de la ressource en haut de sa page : une pastille à la couleur du menu de l'interface d'administration
// (reference/pages.json, couleurs), qui mène à la liste de l'univers dans l'index de la page Référence.
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import nav from '../nav.graphv1.json'

// Ancre du titre de l'univers dans l'index (même règle que VitePress pour les titres).
const ancre = (texte: string) => texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const route = useRoute()
const univers = computed(() => {
  const cle = /\/reference\/ressources\/([^/]+)\//.exec(route.path)?.[1]
  const nom = cle && (nav.sections as Record<string, string>)[cle]
  if (!nom) return null
  return { nom, couleur: (nav.couleurs as Record<string, string>)[cle], lien: withBase(`/reference/#${ancre(nom)}`) }
})
</script>

<template>
  <a
    v-if="univers"
    class="univers-pill"
    :href="univers.lien"
    :style="univers.couleur ? { '--univers-couleur': univers.couleur } : undefined"
    :title="`Toutes les ressources de l’univers ${univers.nom}`"
  >{{ univers.nom }}</a>
</template>

<style scoped>
/* Fond teinté et texte de la couleur de l'univers. Le texte est assombri en thème clair et éclairci en thème sombre,
   pour rester lisible avec les couleurs très pâles (Inscription) ou très foncées (Planification). */
.univers-pill {
  --univers: var(--univers-couleur, var(--vp-c-text-3));
  display: inline-block;
  margin-bottom: 16px;
  padding: 2px 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--univers) 16%, transparent);
  color: color-mix(in srgb, var(--univers) 45%, black);
  font-size: 13px;
  font-weight: 600;
  line-height: 22px;
  text-decoration: none;
  transition: background-color 0.2s;
}

:root.dark .univers-pill {
  background: color-mix(in srgb, var(--univers) 22%, transparent);
  color: color-mix(in srgb, var(--univers) 60%, white);
}

.univers-pill:hover {
  background: color-mix(in srgb, var(--univers) 28%, transparent);
}
</style>
