import generated from './nav.graphv1.json'

const nav = [
    {
        text: 'Créer votre intégration',
        items: [
            {
                text: 'Prise en main de l’API',
                link: '/creer-votre-integration/prise-en-main-de-l-api',
            },
            {
                text: 'Mise en place d’un webhook',
                link: '/creer-votre-integration/mise-en-place-d-un-webhook',
            },
        ],
    },
    {
        collapsed: true,
        text: 'Référence',
        link: '/reference/',
        items: [
            {
                collapsed: true,
                text: 'Ressources',
                items: [
                    {
                        collapsed: true,
                        text: 'Core',
                        items: [
                            {
                                text: 'Adresse',
                                link: '/reference/ressources/core/adresse',
                            },
                            {
                                text: 'Campus',
                                link: '/reference/ressources/core/campus',
                            },
                            {
                                text: 'Civilité',
                                link: '/reference/ressources/core/civilite',
                            },
                            {
                                text: 'E-mail',
                                link: '/reference/ressources/core/e-mail',
                            },
                            {
                                text: 'Instance',
                                link: '/reference/ressources/core/instance',
                            },
                            {
                                text: 'Marque',
                                link: '/reference/ressources/core/marque',
                            },
                            {
                                text: 'Note',
                                link: '/reference/ressources/core/note',
                            },
                            {
                                text: 'Pays',
                                link: '/reference/ressources/core/pays',
                            },
                            {
                                text: 'Période',
                                link: '/reference/ressources/core/periode',
                            },
                            {
                                text: 'Programme',
                                link: '/reference/ressources/core/programme',
                            },
                            {
                                text: 'Référence externe',
                                link: '/reference/ressources/core/reference-externe',
                            },
                            {
                                text: 'Téléphone',
                                link: '/reference/ressources/core/telephone',
                            },
                            {
                                text: 'Utilisateur',
                                link: '/reference/ressources/core/utilisateur',
                            },
                            {
                                text: 'Commentaire',
                                link: '/reference/ressources/core/commentaire',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Fichiers',
                        items: [
                            {
                                text: 'Description',
                                link: '/reference/ressources/file/description'
                            },
                            {
                                text: 'Dossier',
                                link: '/reference/ressources/file/directory'
                            },
                            {
                                text: 'Fichier',
                                link: '/reference/ressources/file/file'
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Académie',
                        items: [
                            {
                                text: 'Enseignant',
                                link: '/reference/ressources/academie/enseignant'
                            }
                        ]
                    },
                    {
                        collapsed: true,
                        text: 'Admission',
                        items: [
                            {
                                text: 'Agent',
                                link: '/reference/ressources/admission/agent'
                            },
                            {
                                text: 'Canal d’acquisition',
                                link: '/reference/ressources/admission/canal-acquisition',
                            },
                            {
                                text: 'Candidat',
                                link: '/reference/ressources/admission/candidat',
                            },
                            {
                                text: 'Dossier de candidature',
                                link: '/reference/ressources/admission/dossier',
                            },
                            {
                                text: 'État de candidature',
                                link: '/reference/ressources/admission/etat-de-candidature',
                            },
                            {
                                text: 'Voie d’admission',
                                link: '/reference/ressources/admission/voie-d-admission',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Inscription',
                        items: [
                            {
                                text: 'Apprenant',
                                link: '/reference/ressources/inscription/apprenant',
                            },
                            {
                                text: 'Inscription',
                                link: '/reference/ressources/inscription/inscription',
                            },
                            {
                                text: 'Issue / État d’inscription',
                                link: '/reference/ressources/inscription/issue-etat-d-inscription',
                            },
                            {
                                text: 'Origine',
                                link: '/reference/ressources/inscription/origine',
                            },
                            {
                                text: 'Parcours',
                                link: '/reference/ressources/inscription/parcours',
                            },
                            {
                                text: 'Liaison entre un programme et un régime',
                                link: '/reference/ressources/inscription/programme-regime',
                            },
                            {
                                text: 'Régime de l’apprenant',
                                link: '/reference/ressources/inscription/regime-de-l-apprenant',
                            },
                            {
                                text: 'Tuteur',
                                link: '/reference/ressources/inscription/tuteur',
                            },
                            {
                                text: 'Voie d’entrée',
                                link: '/reference/ressources/inscription/voie-d-entree',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Finance',
                        items: [
                            {
                                text: 'Affaire',
                                link: '/reference/ressources/finance/affaire',
                            },
                            {
                                text: 'Lignes de balance client',
                                link: '/reference/ressources/finance/balance-client',
                            },
                            {
                                text: 'Client',
                                link: '/reference/ressources/finance/client',
                            },
                            {
                                text: 'Mandat SEPA',
                                link: '/reference/ressources/finance/mandat-sepa',
                            },
                            {
                                text: 'Nature du client',
                                link: '/reference/ressources/finance/nature-client',
                            },
                            {
                                text: 'Société de facturation',
                                link: '/reference/ressources/finance/societe-de-facturation',
                            }
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Pédagogie',
                        items: [
                            {
                                text: 'Cours',
                                link: '/reference/ressources/pedagogie/cours',
                            },
                            {
                                text: 'Département',
                                link: '/reference/ressources/pedagogie/departement',
                            },
                            {
                                text: 'Évaluation',
                                link: '/reference/ressources/pedagogie/evaluation',
                            },
                            {
                                text: 'Séquence',
                                link: '/reference/ressources/pedagogie/sequence',
                            },
                            {
                                text: 'Type de séquence',
                                link: '/reference/ressources/pedagogie/type-de-sequence',
                            }
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Planification',
                        items: [
                            {
                                text: 'Événement du calendrier',
                                link: '/reference/ressources/planification/evenement-du-calendrier',
                            },
                            {
                                text: 'Ressource d’événement',
                                link: '/reference/ressources/planification/ressource-d-evenement',
                            },
                            {
                                text: 'Type d’événement',
                                link: '/reference/ressources/planification/type-d-evenement',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Relation entreprise',
                        items: [
                            {
                                text: 'Autre lieu de formation',
                                link: '/reference/ressources/relation-entreprise/autre-lieu-de-formation',
                            },
                            {
                                text: 'Convention',
                                link: '/reference/ressources/relation-entreprise/convention',
                            },
                            {
                                text: 'Échéancier de facturation',
                                link: '/reference/ressources/relation-entreprise/echeancier-de-facturation',
                            },
                            {
                                text: 'Entreprise',
                                link: '/reference/ressources/relation-entreprise/entreprise',
                            },
                            {
                                text: 'État de convention',
                                link: '/reference/ressources/relation-entreprise/etat-de-convention',
                            },
                            {
                                text: 'Frais de formation',
                                link: '/reference/ressources/relation-entreprise/frais-de-formation',
                            },
                            {
                                text: 'Organisme financeur',
                                link: '/reference/ressources/relation-entreprise/organisme-financeur',
                            },
                            {
                                text: 'Professionnel',
                                link: '/reference/ressources/relation-entreprise/professionnel',
                            },
                            {
                                text: 'Rémunération de l’apprenant',
                                link: '/reference/ressources/relation-entreprise/remuneration',
                            },
                            {
                                text: 'Type de convention',
                                link: '/reference/ressources/relation-entreprise/type-de-convention',
                            },
                            {
                                text: 'Type de frais de formation',
                                link: '/reference/ressources/relation-entreprise/type-de-frais-de-formation',
                            }
                        ],
                    }
                ],
            },
            {
                collapsed: true,
                text: 'Cas d’usage',
                items: [
                    {
                        text: 'Créer un utilisateur',
                        link: '/reference/cas-d-usage/creer-un-nouvel-utilisateur',
                    },
                    {
                        text: 'Téléverser un document',
                        link: '/reference/cas-d-usage/televerser-un-document',
                    },
                    {
                        collapsed: true,
                        text: 'Admission',
                        items: [
                            {
                                text: 'Créer une candidature',
                                link: '/reference/cas-d-usage/creer-un-nouveau-dossier-de-candidature',
                            },
                            {
                                text: 'Récupérer les données financières du dossier de candidature',
                                link: '/reference/cas-d-usage/recuperer-les-donnees-financieres-du-dossier-de-candidature',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Inscription',
                        items: [
                            {
                                text: 'Créer une inscription',
                                link: '/reference/cas-d-usage/creer-un-nouveau-dossier-d-inscription',
                            },
                            {
                                text: 'Récupérer les notes d’un apprenant',
                                link: '/reference/cas-d-usage/recuperer-les-notes-d-un-apprenant',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Planification',
                        items: [
                            {
                                text: 'Modifier un événement du calendrier',
                                link: '/reference/cas-d-usage/modifier-un-evenement-du-calendrier',
                            },
                        ],
                    },
                    {
                        collapsed: true,
                        text: 'Référentiel',
                        items: [
                            {
                                text: 'Modèle d’utilisateur',
                                link: '/reference/ressources/referentiel/modele-utilisateur',
                            }
                        ]
                    },
                    {
                        collapsed: true,
                        text: 'Relation entreprise',
                        items: [
                            {
                                text: 'Créer une nouvelle convention',
                                link: '/reference/cas-d-usage/creer-une-nouvelle-convention',
                            },
                            {
                                text: 'Appliquer un échéancier à une convention',
                                link: '/reference/cas-d-usage/appliquer-un-echeancier-a-une-convention',
                            },
                        ],
                    },
                ],
            }
        ],
    },
];

// Pages de ressources générées depuis le modèle de GraphV1 (npm run reference) : ajoutées au menu si elles n’y sont pas déjà.
function addGeneratedPages(items) {
    const links = new Set();
    const collect = entries => entries.forEach(e => { if (e.link) links.add(e.link); if (e.items) collect(e.items); });
    collect(items);
    const resources = items.find(e => e.text === 'Référence')?.items.find(e => e.text === 'Ressources');
    if (!resources) return;
    for (const page of generated.pages.filter(p => !links.has(p.link))) {
        const text = generated.sections[page.section] ?? page.section;
        let section = resources.items.find(e => e.text === text);
        if (!section) resources.items.push(section = { collapsed: true, text, items: [] });
        section.items.push({ text: page.text, link: page.link });
    }
}

// Marque chaque univers des ressources (data-univers) : theme/univers.css colore le trait à gauche de ses entrées,
// avec les couleurs du menu de l'interface d'administration.
function addUniversColors(items) {
    const resources = items.find(e => e.text === 'Référence')?.items.find(e => e.text === 'Ressources');
    const keys = Object.fromEntries(Object.entries(generated.sections).map(([key, text]) => [text, key]));
    for (const section of resources?.items ?? []) {
        const key = keys[section.text];
        if (key) section.text = `<span data-univers="${key}">${section.text}</span>`;
    }
}

addGeneratedPages(nav);
addUniversColors(nav);

export default nav;
