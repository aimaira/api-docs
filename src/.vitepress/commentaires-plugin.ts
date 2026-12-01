import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

export type Statut = 'ouvert' | 'en-cours' | 'resolu'

export interface Commentaire {
    id: string
    date: string
    page: string
    section: string
    selecteur: string
    extrait: string
    texte: string
    // Traits à main levée (stylet ou souris), en fractions du rectangle de l'élément `selecteur` : [x, y, x, y, …].
    dessin?: { traits: number[][] }
    // Mots barrés ou entourés par les traits, pour lire le commentaire sans la page.
    texteMarque?: string
    // Suivi du traitement : absent = ouvert.
    statut?: Statut
    reponse?: string
    session?: string
    majLe?: string
}

const STATUTS: Statut[] = ['ouvert', 'en-cours', 'resolu']

function dessinValide(dessin: unknown): { traits: number[][] } | undefined {
    const traits = (dessin as { traits?: unknown })?.traits
    if (!Array.isArray(traits)) return undefined
    const propres = traits
        .filter((t): t is number[] => Array.isArray(t) && t.length >= 4 && t.every(n => typeof n === 'number' && Number.isFinite(n)))
        .map(t => t.map(n => Math.round(n * 10000) / 10000))
    return propres.length ? { traits: propres } : undefined
}

// Serveur de dev uniquement : les commentaires laissés avec la barre de relecture (theme/CommentToolbar.vue)
// sont enregistrés dans commentaires.json, à la racine du dépôt (ignoré par git).
//
// Le fichier n'est modifié que par ce middleware, une écriture à la fois : chaque requête relit le fichier, change
// seulement son commentaire et réécrit par renommage atomique. Un client ou une session ne peut donc pas effacer les
// commentaires des autres. Un fichier illisible n'est jamais écrasé (erreur 500).
export default function commentaires(fichier: string): Plugin {
    const lire = (): Commentaire[] => (fs.existsSync(fichier) ? JSON.parse(fs.readFileSync(fichier, 'utf8') || '[]') : [])
    const ecrire = (liste: Commentaire[]) => {
        const temporaire = path.join(path.dirname(fichier), `.${path.basename(fichier)}.${process.pid}.tmp`)
        fs.writeFileSync(temporaire, JSON.stringify(liste, null, 2) + '\n')
        fs.renameSync(temporaire, fichier)
    }

    // File d'attente : les lectures-modifications-écritures ne se chevauchent jamais.
    let file: Promise<unknown> = Promise.resolve()
    const modifier = <T>(operation: (liste: Commentaire[]) => { liste?: Commentaire[]; resultat: T }) => {
        const suivante = file.then(() => {
            const { liste, resultat } = operation(lire())
            if (liste) ecrire(liste)
            return resultat
        })
        file = suivante.catch(() => undefined)
        return suivante
    }

    return {
        name: 'commentaires-de-relecture',
        apply: 'serve',
        configureServer(server) {
            server.middlewares.use('/__commentaires', (req, res) => {
                const envoyer = (statut: number, corps?: unknown) => {
                    res.statusCode = statut
                    res.setHeader('Content-Type', 'application/json')
                    res.end(corps === undefined ? '' : JSON.stringify(corps))
                }
                const echec = (e: unknown) => envoyer(500, { erreur: String(e) })
                const id = decodeURIComponent((req.url ?? '/').replace(/^\/|\?.*$/g, ''))

                if (req.method === 'GET') {
                    try {
                        return envoyer(200, lire())
                    } catch (e) {
                        return echec(e)
                    }
                }
                if (req.method === 'DELETE' && id) {
                    modifier(liste => ({ liste: liste.filter(c => c.id !== id), resultat: null })).then(() => envoyer(204), echec)
                    return
                }
                if (req.method !== 'POST' && !(req.method === 'PATCH' && id)) return envoyer(405)

                let corps = ''
                req.on('data', morceau => (corps += morceau))
                req.on('end', () => {
                    let donnees: Record<string, unknown>
                    try {
                        donnees = JSON.parse(corps || '{}')
                    } catch {
                        return envoyer(400)
                    }

                    // PATCH /__commentaires/{id} : { statut?, reponse?, session? } — suivi du traitement.
                    if (req.method === 'PATCH') {
                        const { statut, reponse, session } = donnees
                        if (statut !== undefined && !STATUTS.includes(statut as Statut)) return envoyer(400)
                        modifier(liste => {
                            const cible = liste.find(c => c.id === id)
                            if (!cible) return { resultat: undefined }
                            if (statut !== undefined) cible.statut = statut as Statut
                            if (reponse !== undefined) cible.reponse = String(reponse).slice(0, 4000)
                            if (session !== undefined) cible.session = String(session).slice(0, 200)
                            cible.majLe = new Date().toISOString()
                            return { liste, resultat: cible }
                        }).then(c => (c ? envoyer(200, c) : envoyer(404)), echec)
                        return
                    }

                    const { page, section, selecteur, extrait, texte, dessin, texteMarque } = donnees as Record<string, string | undefined>
                    const traits = dessinValide(dessin)
                    if (!texte?.trim() && !traits) return envoyer(400)
                    const commentaire: Commentaire = {
                        // Horodatage + aléa : deux clients qui commentent dans la même milliseconde ont des id distincts.
                        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
                        date: new Date().toISOString(),
                        page: String(page ?? ''),
                        section: String(section ?? ''),
                        selecteur: String(selecteur ?? ''),
                        extrait: String(extrait ?? '').slice(0, 300),
                        texte: String(texte ?? '').trim(),
                        ...(traits ? { dessin: traits, texteMarque: String(texteMarque ?? '').slice(0, 500) } : {}),
                        statut: 'ouvert',
                    }
                    modifier(liste => ({ liste: [...liste, commentaire], resultat: commentaire })).then(c => envoyer(201, c), echec)
                })
            })
        },
    }
}
