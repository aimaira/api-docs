import { fileURLToPath } from 'node:url'
import type { IncomingMessage } from 'node:http'
import { loadEnv, type Plugin } from 'vite'

// Serveur de dev uniquement : relaie les requêtes du bouton « Envoyer » (theme/ApiConsole.vue) vers l'API configurée.
// Le navigateur appelle alors sa propre origine, sans CORS : le site de dev marche ainsi depuis localhost, depuis
// une autre machine ou à travers un tunnel, même si l'API n'autorise pas cette origine.
// Le serveur de dev peut être exposé (tunnel) : il ne relaie que vers les hôtes d'Aimaira et la machine locale.
//
// Accès local : si .env.local (à la racine du dépôt, ignoré par git) définit AIMAIRA_API_URL, AIMAIRA_API_USER et
// AIMAIRA_API_PASSWORD (ou AIMAIRA_API_KEY), « Essayer l'API » s'y connecte tout seul. Le mot de passe ne quitte pas
// le serveur : le relais ajoute l'authentification. Réservé aux requêtes de cette machine : à travers un tunnel,
// n'importe qui pourrait sinon écrire dans l'API avec ces identifiants.
const HOTES_AUTORISES = /(^|\.)(aimaira\.net|aimaira\.com|azurewebsites\.net)$/i
const EN_TETES_RELAYES = ['authorization', 'content-type', 'accept']

function autorise(url: URL): boolean {
    if (url.protocol === 'https:') return HOTES_AUTORISES.test(url.hostname)
    return url.protocol === 'http:' && url.hostname === 'localhost'
}

// Requête de cette machine : boucle locale, hôte localhost et aucun en-tête de tunnel (Cloudflare, proxy).
function depuisCetteMachine(req: IncomingMessage): boolean {
    const adresse = req.socket.remoteAddress ?? ''
    const boucle = adresse === '127.0.0.1' || adresse === '::1' || adresse === '::ffff:127.0.0.1'
    const hote = String(req.headers.host ?? '').replace(/:\d+$/, '')
    const tunnel = Object.keys(req.headers).some(nom => nom.startsWith('cf-') || nom === 'x-forwarded-for' || nom === 'forwarded')
    return boucle && (hote === 'localhost' || hote === '127.0.0.1') && !tunnel
}

interface AccesLocal { url: string; user: string; authorization: Record<string, string> }

function lireAccesLocal(): AccesLocal | null {
    const racine = fileURLToPath(new URL('../..', import.meta.url))
    const env = loadEnv('development', racine, 'AIMAIRA_')
    const url = env.AIMAIRA_API_URL?.replace(/\/+$/, '')
    if (!url) return null
    if (env.AIMAIRA_API_KEY) return { url, user: 'clé d’API', authorization: { 'x-apikey': env.AIMAIRA_API_KEY } }
    if (!env.AIMAIRA_API_USER || !env.AIMAIRA_API_PASSWORD) return null
    const basic = Buffer.from(`${env.AIMAIRA_API_USER}:${env.AIMAIRA_API_PASSWORD}`).toString('base64')
    return { url, user: env.AIMAIRA_API_USER, authorization: { authorization: `Basic ${basic}` } }
}

export default function essayerProxy(): Plugin {
    return {
        name: 'essayer-proxy',
        apply: 'serve',
        configureServer(server) {
            const accesLocal = lireAccesLocal()

            server.middlewares.use('/__essayer', async (req, res) => {
                const repondre = (statut: number, texte: string) => {
                    res.statusCode = statut
                    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
                    res.end(texte)
                }

                // URL et utilisateur de l'accès local, sans le mot de passe.
                if (req.url?.startsWith('/acces-local')) {
                    if (!accesLocal || !depuisCetteMachine(req)) return repondre(404, 'Pas d’accès local.')
                    res.setHeader('Content-Type', 'application/json')
                    return res.end(JSON.stringify({ url: accesLocal.url, user: accesLocal.user }))
                }

                let url: URL
                try {
                    url = new URL(String(req.headers['x-essayer-cible'] ?? ''))
                } catch {
                    return repondre(400, 'En-tête X-Essayer-Cible absent ou invalide.')
                }
                if (!autorise(url)) return repondre(403, `Le serveur de dev ne relaie pas vers ${url.host}.`)

                const morceaux: Buffer[] = []
                for await (const morceau of req) morceaux.push(morceau as Buffer)
                const corps = Buffer.concat(morceaux)

                const headers: Record<string, string> = {}
                for (const nom of EN_TETES_RELAYES) if (req.headers[nom]) headers[nom] = String(req.headers[nom])

                // Accès local : authentification ajoutée ici, seulement vers son API et depuis cette machine.
                if (req.headers['x-essayer-acces-local'] === '1') {
                    if (!accesLocal || !depuisCetteMachine(req) || !url.href.startsWith(`${accesLocal.url}/`) && url.href !== accesLocal.url)
                        return repondre(403, 'Accès local refusé : il ne sert que depuis cette machine, vers son API.')
                    delete headers.authorization
                    Object.assign(headers, accesLocal.authorization)
                }

                try {
                    const reponse = await fetch(url, {
                        method: req.method,
                        headers,
                        body: corps.length ? corps : undefined,
                        redirect: 'manual',
                    })
                    res.statusCode = reponse.status
                    res.statusMessage = reponse.statusText
                    const type = reponse.headers.get('content-type')
                    if (type) res.setHeader('Content-Type', type)
                    res.end(Buffer.from(await reponse.arrayBuffer()))
                } catch (erreur) {
                    repondre(502, `Le serveur de dev n’a pas pu joindre ${url.host} : ${(erreur as Error).message}`)
                }
            })
        },
    }
}
