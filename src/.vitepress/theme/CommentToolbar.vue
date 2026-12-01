<script setup lang="ts">
// Barre de relecture, en mode dev seulement : on pointe un élément de la page, ou on dessine dessus (Apple Pencil,
// stylet ou souris : barrer, entourer…), et on laisse un commentaire, enregistré dans commentaires.json par le serveur
// de dev (voir .vitepress/commentaires-plugin.ts). Repliée en pastille quand on n'annote pas.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

interface Commentaire {
  id: string
  page: string
  section: string
  selecteur: string
  extrait: string
  texte: string
  dessin?: { traits: number[][] }
  texteMarque?: string
  statut?: 'ouvert' | 'en-cours' | 'resolu'
  reponse?: string
}

const STATUTS = { ouvert: 'Ouvert', 'en-cours': 'En cours', resolu: 'Résolu' }

const API = '/__commentaires'
// Blocs auxquels un dessin s'accroche : ses traits sont enregistrés relativement à ce bloc.
const BLOCS = 'p, li, td, th, pre, h1, h2, h3, h4, h5, h6, blockquote, table, .custom-block, div[class*="language-"]'

const route = useRoute()
const commentaires = ref<Commentaire[]>([])
const ouvert = ref(false)
const pointage = ref(false)
const dessin = ref(false)
const survol = ref<DOMRect | null>(null)
const cible = ref<Element | null>(null)
const texte = ref('')
const liste = ref(false)
const reperes = ref<{ id: string; numero: number; top: number; left: number }[]>([])
const dessinsPage = ref<{ id: string; chemins: string[] }[]>([])
// Traits en cours, en coordonnées de page : [x, y, x, y, …].
const traits = ref<number[][]>([])
const saisie = ref<HTMLTextAreaElement | null>(null)

const page = computed(() => route.path)
const dePage = computed(() => commentaires.value.filter(c => c.page === page.value))
const deploye = computed(() => ouvert.value || pointage.value || dessin.value || !!cible.value || liste.value || traits.value.length > 0)

async function charger() {
  commentaires.value = await fetch(API).then(r => r.json()).catch(() => [])
  await placerReperes()
}

// Chemin CSS stable depuis le contenu de la page (ou le corps du document).
function selecteur(element: Element): string {
  const parties: string[] = []
  let courant: Element | null = element
  while (courant && courant !== document.body) {
    if (courant.id) {
      parties.unshift(`#${CSS.escape(courant.id)}`)
      break
    }
    const parent = courant.parentElement
    const memes = parent ? [...parent.children].filter(e => e.tagName === courant!.tagName) : []
    parties.unshift(memes.length > 1 ? `${courant.tagName.toLowerCase()}:nth-of-type(${memes.indexOf(courant) + 1})` : courant.tagName.toLowerCase())
    courant = parent
  }
  return parties.join(' > ')
}

// Titre le plus proche au-dessus de l'élément, pour situer le commentaire en le lisant.
function section(element: Element): string {
  const titres = [...document.querySelectorAll('.vp-doc h1, .vp-doc h2, .vp-doc h3, .vp-doc h4')]
  const avant = titres.filter(t => t === element || t.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING)
  return avant.at(-1)?.textContent?.replace(/[​\s]+/g, ' ').trim() ?? ''
}

const dansLaBarre = (element: EventTarget | null) => element instanceof Element && !!element.closest('.relecture')

function chemin(trait: number[]): string {
  let d = ''
  for (let i = 0; i + 1 < trait.length; i += 2) d += `${i ? ' L' : 'M'}${trait[i].toFixed(1)} ${trait[i + 1].toFixed(1)}`
  return d
}

// Rectangle d'un élément en coordonnées de page (hauteur et largeur jamais nulles).
function rectPage(element: Element) {
  const r = element.getBoundingClientRect()
  return { left: r.left + window.scrollX, top: r.top + window.scrollY, width: Math.max(r.width, 1), height: Math.max(r.height, 1) }
}

// ----- Pointage -----

function survoler(event: PointerEvent) {
  if (!pointage.value || dansLaBarre(event.target)) return (survol.value = null)
  survol.value = (event.target as Element).getBoundingClientRect()
}

function choisir(event: MouseEvent) {
  if (dansLaBarre(event.target)) return
  // En dessin, un trait qui finit sur un lien ne doit pas le suivre.
  if (dessin.value) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  if (!pointage.value) return
  event.preventDefault()
  event.stopPropagation()
  cible.value = event.target as Element
  survol.value = cible.value.getBoundingClientRect()
  pointage.value = false
  nextTick(() => saisie.value?.focus())
}

// ----- Dessin -----
// Le stylet (et la souris) dessinent ; le doigt continue de faire défiler la page.

let pointeur: number | null = null

function commencerTrait(event: PointerEvent) {
  if (!dessin.value || dansLaBarre(event.target)) return
  if (event.pointerType !== 'pen' && !(event.pointerType === 'mouse' && event.button === 0)) return
  event.preventDefault()
  event.stopPropagation()
  pointeur = event.pointerId
  traits.value.push([event.pageX, event.pageY])
}

function prolongerTrait(event: PointerEvent) {
  if (pointeur !== event.pointerId) return
  event.preventDefault()
  const trait = traits.value[traits.value.length - 1]
  for (const e of event.getCoalescedEvents?.() ?? [event]) trait.push(e.pageX, e.pageY)
}

function finirTrait(event: PointerEvent) {
  if (pointeur !== event.pointerId) return
  pointeur = null
  const trait = traits.value[traits.value.length - 1]
  if (trait.length === 2) trait.push(trait[0] + 0.5, trait[1] + 0.5) // un simple point reste visible
}

// Sur iPad, seul preventDefault sur touchstart empêche le stylet de faire défiler la page.
function bloquerDefilementStylet(event: TouchEvent) {
  if (dessin.value && !dansLaBarre(event.target) && [...event.changedTouches].some(t => (t as Touch & { touchType?: string }).touchType === 'stylus'))
    event.preventDefault()
}

function boite(trait: number[]) {
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity
  for (let i = 0; i + 1 < trait.length; i += 2) {
    x1 = Math.min(x1, trait[i]); x2 = Math.max(x2, trait[i])
    y1 = Math.min(y1, trait[i + 1]); y2 = Math.max(y2, trait[i + 1])
  }
  return { x1, y1, x2, y2 }
}

// Mots barrés (trait plutôt horizontal : les mots qu'il touche) ou entourés (les mots dont le centre est dedans).
function texteMarque(liste: number[][]): string {
  const racine = document.querySelector('.vp-doc')
  if (!racine) return ''
  const zones = liste.map(t => {
    const b = boite(t)
    return {
      x1: b.x1 - window.scrollX - 2, y1: b.y1 - window.scrollY - 2, x2: b.x2 - window.scrollX + 2, y2: b.y2 - window.scrollY + 2,
      barre: b.y2 - b.y1 < 0.3 * (b.x2 - b.x1),
    }
  })
  const touche = (r: DOMRect, z: typeof zones[number]) => r.right >= z.x1 && r.left <= z.x2 && r.bottom >= z.y1 && r.top <= z.y2
  const contient = (r: DOMRect, z: typeof zones[number]) => {
    const x = r.left + r.width / 2, y = r.top + r.height / 2
    return x >= z.x1 && x <= z.x2 && y >= z.y1 && y <= z.y2
  }

  const mots: string[] = []
  const range = document.createRange()
  const parcours = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT)
  for (let noeud = parcours.nextNode() as Text | null; noeud; noeud = parcours.nextNode() as Text | null) {
    const parent = noeud.parentElement?.getBoundingClientRect()
    if (!parent || !zones.some(z => touche(parent, z))) continue
    for (const m of noeud.data.matchAll(/\S+/g)) {
      range.setStart(noeud, m.index!)
      range.setEnd(noeud, m.index! + m[0].length)
      const r = range.getBoundingClientRect()
      if (zones.some(z => (z.barre ? touche(r, z) : contient(r, z)))) mots.push(m[0])
    }
  }
  return mots.join(' ').slice(0, 500)
}

// Accroche le dessin au bloc sous son centre, puis ouvre la saisie du commentaire.
function commenterDessin() {
  if (!traits.value.length) return
  const b = traits.value.map(boite).reduce((a, c) => ({ x1: Math.min(a.x1, c.x1), y1: Math.min(a.y1, c.y1), x2: Math.max(a.x2, c.x2), y2: Math.max(a.y2, c.y2) }))
  const x = (b.x1 + b.x2) / 2 - window.scrollX
  const y = (b.y1 + b.y2) / 2 - window.scrollY
  const sous = document.elementsFromPoint(x, y).find(e => !dansLaBarre(e) && e.closest('.vp-doc'))
  cible.value = sous?.closest(BLOCS) ?? document.querySelector('.vp-doc')
  if (!cible.value) return
  survol.value = null
  dessin.value = false
  nextTick(() => saisie.value?.focus())
}

// ----- Enregistrement -----

async function envoyer() {
  if (!cible.value || (!texte.value.trim() && !traits.value.length)) return
  let annotation = {}
  if (traits.value.length) {
    const r = rectPage(cible.value)
    annotation = {
      dessin: { traits: traits.value.map(t => t.map((n, i) => (i % 2 ? (n - r.top) / r.height : (n - r.left) / r.width))) },
      texteMarque: texteMarque(traits.value),
    }
  }
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      page: page.value,
      section: section(cible.value),
      selecteur: selecteur(cible.value),
      extrait: cible.value.textContent?.replace(/\s+/g, ' ').trim() ?? '',
      texte: texte.value,
      ...annotation,
    }),
  })
  traits.value = []
  annuler()
  await charger()
}

// Annuler la saisie d'un dessin revient au dessin, traits conservés.
function annuler() {
  cible.value = null
  survol.value = null
  texte.value = ''
  if (traits.value.length) dessin.value = true
}

function toutArreter() {
  pointage.value = false
  dessin.value = false
  traits.value = []
  annuler()
}

function reduire() {
  toutArreter()
  liste.value = false
  ouvert.value = false
}

function basculerPointage() {
  const actif = !pointage.value
  toutArreter()
  pointage.value = actif
}

function basculerDessin() {
  if (dessin.value) return toutArreter()
  pointage.value = false
  cible.value = null
  survol.value = null
  dessin.value = true
}

async function supprimer(id: string) {
  await fetch(`${API}/${encodeURIComponent(id)}`, { method: 'DELETE' })
  await charger()
}

async function placerReperes() {
  await nextTick()
  reperes.value = dePage.value.flatMap((c, index) => {
    const element = c.selecteur ? document.querySelector(c.selecteur) : null
    if (!element) return []
    const rect = element.getBoundingClientRect()
    return [{ id: c.id, numero: index + 1, top: rect.top + window.scrollY, left: rect.right + window.scrollX }]
  })
  dessinsPage.value = dePage.value.flatMap(c => {
    const element = c.dessin && c.selecteur ? document.querySelector(c.selecteur) : null
    if (!element) return []
    const r = rectPage(element)
    return [{ id: c.id, chemins: c.dessin!.traits.map(t => chemin(t.map((n, i) => (i % 2 ? r.top + n * r.height : r.left + n * r.width)))) }]
  })
}

function montrer(c: Commentaire) {
  document.querySelector(c.selecteur)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function clavier(event: KeyboardEvent) {
  if (event.key === 'Escape') toutArreter()
}

watch(page, () => {
  toutArreter()
  setTimeout(placerReperes, 300)
})
watch(pointage, actif => document.documentElement.classList.toggle('relecture-pointage', actif))
watch(dessin, actif => document.documentElement.classList.toggle('relecture-dessin', actif))

// Liste ouverte : on suit l'avancement des commentaires (traités par des sessions Claude) sans recharger la page.
let rafraichissement: ReturnType<typeof setInterval> | undefined
watch(liste, ouverte => {
  clearInterval(rafraichissement)
  if (ouverte) rafraichissement = setInterval(charger, 10000)
})
onBeforeUnmount(() => clearInterval(rafraichissement))

onMounted(() => {
  charger()
  document.addEventListener('pointermove', survoler, true)
  document.addEventListener('click', choisir, true)
  document.addEventListener('pointerdown', commencerTrait, true)
  document.addEventListener('pointermove', prolongerTrait, true)
  document.addEventListener('pointerup', finirTrait, true)
  document.addEventListener('pointercancel', finirTrait, true)
  document.addEventListener('touchstart', bloquerDefilementStylet, { capture: true, passive: false })
  document.addEventListener('touchmove', bloquerDefilementStylet, { capture: true, passive: false })
  document.addEventListener('keydown', clavier)
  window.addEventListener('resize', placerReperes)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointermove', survoler, true)
  document.removeEventListener('click', choisir, true)
  document.removeEventListener('pointerdown', commencerTrait, true)
  document.removeEventListener('pointermove', prolongerTrait, true)
  document.removeEventListener('pointerup', finirTrait, true)
  document.removeEventListener('pointercancel', finirTrait, true)
  document.removeEventListener('touchstart', bloquerDefilementStylet, true)
  document.removeEventListener('touchmove', bloquerDefilementStylet, true)
  document.removeEventListener('keydown', clavier)
  window.removeEventListener('resize', placerReperes)
})
</script>

<template>
  <div class="relecture">
    <svg class="dessins" width="1" height="1" aria-hidden="true">
      <g v-for="d in dessinsPage" :key="d.id" class="enregistre">
        <path v-for="(p, i) in d.chemins" :key="i" :d="p" />
      </g>
      <g class="en-cours">
        <path v-for="(t, i) in traits" :key="i" :d="chemin(t)" />
      </g>
    </svg>

    <div
      v-if="survol && (pointage || cible)"
      class="cadre"
      :style="{ top: `${survol.top}px`, left: `${survol.left}px`, width: `${survol.width}px`, height: `${survol.height}px` }"
    />

    <button
      v-for="r in reperes"
      :key="r.id"
      class="repere"
      :style="{ top: `${r.top}px`, left: `${r.left}px` }"
      :title="dePage[r.numero - 1]?.texte"
      @click="liste = true; ouvert = true"
    >{{ r.numero }}</button>

    <form v-if="cible" class="saisie" @submit.prevent="envoyer">
      <p class="contexte">{{ section(cible) || page }}<template v-if="traits.length"> · dessin de {{ traits.length }} trait{{ traits.length > 1 ? 's' : '' }}</template></p>
      <textarea
        ref="saisie"
        v-model="texte"
        rows="3"
        :placeholder="traits.length ? 'Votre commentaire (facultatif)' : 'Votre commentaire'"
        @keydown.meta.enter="envoyer"
        @keydown.ctrl.enter="envoyer"
      />
      <div class="actions">
        <button type="button" @click="annuler">{{ traits.length ? 'Reprendre le dessin' : 'Annuler' }}</button>
        <button type="submit" class="principal" :disabled="!texte.trim() && !traits.length">Envoyer</button>
      </div>
    </form>

    <div v-if="liste" class="liste">
      <p v-if="!dePage.length" class="vide">Aucun commentaire sur cette page.</p>
      <ol>
        <li v-for="c in dePage" :key="c.id">
          <button class="lien" @click="montrer(c)">{{ c.section || 'Page' }}</button>
          <span class="statut" :class="c.statut ?? 'ouvert'">{{ STATUTS[c.statut ?? 'ouvert'] }}</span>
          <p v-if="c.texte">{{ c.texte }}</p>
          <p v-if="c.dessin" class="marque">Dessin{{ c.texteMarque ? ` sur « ${c.texteMarque} »` : '' }}</p>
          <p v-if="c.reponse" class="reponse">{{ c.reponse }}</p>
          <button class="supprimer" @click="supprimer(c.id)">Supprimer</button>
        </li>
      </ol>
    </div>

    <button
      v-if="!deploye"
      class="pastille"
      :aria-label="`Relecture : ${dePage.length} commentaire${dePage.length > 1 ? 's' : ''} sur cette page`"
      title="Relecture"
      @click="ouvert = true"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
      </svg>
      <span v-if="dePage.length" class="compte">{{ dePage.length }}</span>
    </button>

    <div v-else class="barre">
      <button :class="{ actif: pointage }" @click="basculerPointage">
        {{ pointage ? 'Choisissez un élément…' : 'Commenter' }}
      </button>
      <button :class="{ actif: dessin }" @click="basculerDessin">Dessiner</button>
      <template v-if="dessin">
        <button :disabled="!traits.length" @click="traits.pop()">Annuler le trait</button>
        <button class="principal" :disabled="!traits.length" @click="commenterDessin">Commenter le dessin</button>
      </template>
      <button @click="liste = !liste">{{ dePage.length }} sur cette page</button>
      <button class="fermer" aria-label="Réduire la barre de relecture" title="Réduire" @click="reduire">×</button>
    </div>
  </div>
</template>

<style scoped>
.relecture {
  font-family: var(--vp-font-family-base);
  font-size: 14px;
}

.barre {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  width: max-content;
  max-width: calc(100vw - 32px);
  padding: 4px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}

button {
  min-height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.barre button:hover,
.actions button:hover {
  background: var(--vp-c-default-soft);
}

.barre button.actif,
button.principal,
.barre button.principal:hover {
  background: var(--vp-c-brand-3);
  /* Turquoise clair dans les deux thèmes : texte foncé, comme les boutons « Envoyer » de l'API. */
  color: #1b1b1f;
  font-weight: 600;
}

.barre .fermer {
  padding: 0 10px;
  color: var(--vp-c-text-2);
  font-size: 18px;
}

button:disabled {
  opacity: 0.5;
  cursor: default;
}

/* Repliée : une pastille dans le coin, qui ne recouvre pas le texte. */
.pastille {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 0;
  height: 36px;
  min-width: 36px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-2);
  opacity: 0.6;
  box-shadow: var(--vp-shadow-1);
  transition: opacity 0.15s;
}

.pastille:hover,
.pastille:focus-visible {
  opacity: 1;
}

.pastille .compte {
  font-size: 12px;
  font-weight: 600;
}

.dessins {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 85;
  overflow: visible;
  pointer-events: none;
}

.dessins path {
  fill: none;
  stroke: #e5484d;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dessins .enregistre {
  opacity: 0.7;
}

.cadre {
  position: fixed;
  z-index: 90;
  pointer-events: none;
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 10%, transparent);
}

.repere {
  position: absolute;
  z-index: 80;
  min-height: 0;
  width: 22px;
  height: 22px;
  padding: 0;
  margin: -11px 0 0 -11px;
  border-radius: 50%;
  background: var(--vp-c-brand-3);
  color: #1b1b1f;
  font-size: 12px;
  font-weight: 600;
}

.saisie,
.liste {
  position: fixed;
  bottom: 72px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  width: min(420px, calc(100vw - 32px));
  max-height: 50vh;
  overflow: auto;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}

.contexte,
.vide {
  margin: 0 0 8px;
  color: var(--vp-c-text-2);
}

textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-family: inherit;
  font-size: 16px;
  resize: vertical;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

ol {
  margin: 0;
  padding-left: 20px;
}

li + li {
  margin-top: 12px;
}

li p {
  margin: 4px 0;
}

.marque {
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.lien {
  min-height: 0;
  padding: 0;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.supprimer {
  min-height: 0;
  padding: 0;
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.statut {
  margin-left: 8px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.statut.en-cours {
  background: var(--vp-c-warning-soft);
  color: var(--vp-c-warning-1);
}

.statut.resolu {
  background: var(--vp-c-success-soft);
  color: var(--vp-c-success-1);
}

.reponse {
  padding-left: 8px;
  border-left: 2px solid var(--vp-c-success-1);
  color: var(--vp-c-text-2);
  font-size: 13px;
  white-space: pre-line;
}
</style>

<style>
.relecture-pointage,
.relecture-pointage * {
  cursor: crosshair !important;
}

/* En dessin : pas de sélection de texte ni de loupe iOS sous le stylet. */
.relecture-dessin,
.relecture-dessin * {
  cursor: crosshair !important;
  -webkit-user-select: none !important;
  user-select: none !important;
  -webkit-touch-callout: none !important;
}
</style>
