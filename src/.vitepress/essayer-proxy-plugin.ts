import type { Plugin } from 'vite'

// Serveur de dev uniquement : relaie les requêtes du bouton « Envoyer » (theme/ApiConsole.vue) vers l'API configurée.
// Le navigateur appelle alors sa propre origine, sans CORS : le site de dev marche ainsi depuis localhost, depuis
// une autre machine ou à travers un tunnel, même si l'API n'autorise pas cette origine.
// Le serveur de dev peut être exposé (tunnel) : il ne relaie que vers les hôtes d'Aimaira et la machine locale.
const HOTES_AUTORISES = /(^|\.)(aimaira\.net|aimaira\.com|azurewebsites\.net)$/i
const EN_TETES_RELAYES = ['authorization', 'content-type', 'accept']

function autorise(url: URL): boolean {
    if (url.protocol === 'https:') return HOTES_AUTORISES.test(url.hostname)
    return url.protocol === 'http:' && url.hostname === 'localhost'
}

export default function essayerProxy(): Plugin {
    return {
        name: 'essayer-proxy',
        apply: 'serve',
        configureServer(server) {
            server.middlewares.use('/__essayer', async (req, res) => {
                const repondre = (statut: number, texte: string) => {
                    res.statusCode = statut
                    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
                    res.end(texte)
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
