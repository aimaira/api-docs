# Référence

L’API d’AIMAIRA est une API REST qui suit le protocole OData v4. Chaque ressource a sa propre URL, les requêtes
utilisent les verbes HTTP standard (`GET`, `POST`, `PUT`, `DELETE`), les corps de requête et les réponses sont
en JSON, et le résultat est indiqué par le code de réponse HTTP. L’authentification se fait en HTTP Basic ou par clé
d’API (voir [Authentification](/creer-votre-integration/prise-en-main-de-l-api#authentification)).

## Description OpenAPI

Toute la référence est aussi disponible au format OpenAPI 3 : [openapi.json](/openapi.json). Le fichier s’importe dans
Postman, Insomnia ou un générateur de client, et est mis à jour avec la documentation.

## Univers

Les ressources de l’API sont classées par univers, comme dans le menu de navigation de l’interface d’administration.

L’univers `Core` est un univers virtuel qui contient toutes les ressources transverses à plusieurs Univers.

### Référence

<!-- reference:index:start — liste générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

<ReferenceIndex>

<div class="reference-index-univers">

#### Core {.univers style="--univers-couleur: var(--vp-c-text-3)"}

- [Adresse](/reference/ressources/core/adresse)
- [Campus](/reference/ressources/core/campus)
- [Civilité](/reference/ressources/core/civilite)
- [Commentaire](/reference/ressources/core/commentaire)
- [E-mail](/reference/ressources/core/e-mail)
- [Instance](/reference/ressources/core/instance)
- [Marque](/reference/ressources/core/marque)
- [Note](/reference/ressources/core/note)
- [Pays](/reference/ressources/core/pays)
- [Période](/reference/ressources/core/periode)
- [Programme](/reference/ressources/core/programme)
- [Référence externe](/reference/ressources/core/reference-externe)
- [Téléphone](/reference/ressources/core/telephone)
- [Utilisateur](/reference/ressources/core/utilisateur)

</div>

<div class="reference-index-univers">

#### Fichiers {.univers style="--univers-couleur: var(--vp-c-text-3)"}

- [Description](/reference/ressources/file/description)
- [Dossier](/reference/ressources/file/directory)
- [Fichier](/reference/ressources/file/file)

</div>

<div class="reference-index-univers">

#### Académie {.univers style="--univers-couleur: #38B3D2"}

- [Balance enseignant](/reference/ressources/academie/balance-enseignant)
- [Catégorie d’enseignant](/reference/ressources/academie/categorie-d-enseignant)
- [Contrat d’enseignant](/reference/ressources/academie/contrat-d-enseignant)
- [Employeur](/reference/ressources/academie/employeur)
- [Enseignant](/reference/ressources/academie/enseignant)
- [Export de virements](/reference/ressources/academie/export-de-virements)
- [Ligne de contrat](/reference/ressources/academie/ligne-de-contrat)
- [Rattachement d’un enseignant à une catégorie](/reference/ressources/academie/rattachement-d-un-enseignant-a-une-categorie)
- [Type de prestation RH](/reference/ressources/academie/type-de-prestation-rh)
- [Type de relation contractuelle](/reference/ressources/academie/type-de-relation-contractuelle)

</div>

<div class="reference-index-univers">

#### Admission {.univers style="--univers-couleur: #75A633"}

- [Agent](/reference/ressources/admission/agent)
- [Autre candidature](/reference/ressources/admission/autre-candidature)
- [Canal d’acquisition du candidat](/reference/ressources/admission/canal-acquisition)
- [Candidat](/reference/ressources/admission/candidat)
- [Cible](/reference/ressources/admission/cible)
- [Cible d’une voie d’admission](/reference/ressources/admission/cible-d-une-voie-d-admission)
- [Créneau](/reference/ressources/admission/creneau)
- [Créneau d’une voie d’admission](/reference/ressources/admission/creneau-d-une-voie-d-admission)
- [Dossier de candidature](/reference/ressources/admission/dossier)
- [État de candidature](/reference/ressources/admission/etat-de-candidature)
- [Évaluateur](/reference/ressources/admission/evaluateur)
- [Expérience professionnelle](/reference/ressources/admission/experience-professionnelle)
- [Niveau d’études](/reference/ressources/admission/niveau-d-etudes)
- [Niveau de langue](/reference/ressources/admission/niveau-de-langue)
- [Ouverture](/reference/ressources/admission/ouverture)
- [Pays d’un agent](/reference/ressources/admission/pays-d-un-agent)
- [Qualification](/reference/ressources/admission/qualification)
- [Question ouverte](/reference/ressources/admission/question-ouverte)
- [Référent](/reference/ressources/admission/referent)
- [Réponse à une question ouverte](/reference/ressources/admission/reponse-a-une-question-ouverte)
- [Résultat de test](/reference/ressources/admission/resultat-de-test)
- [Scolarité antérieure](/reference/ressources/admission/scolarite-anterieure)
- [Session](/reference/ressources/admission/session)
- [Test](/reference/ressources/admission/test)
- [Type d’emploi](/reference/ressources/admission/type-d-emploi)
- [Type de qualification](/reference/ressources/admission/type-de-qualification)
- [Type de test](/reference/ressources/admission/type-de-test)
- [Voie d’admission](/reference/ressources/admission/voie-d-admission)

</div>

<div class="reference-index-univers">

#### Finance {.univers style="--univers-couleur: #ED7021"}

- [Affaire](/reference/ressources/finance/affaire)
- [Balance client](/reference/ressources/finance/balance-client)
- [Catégorie de prestation](/reference/ressources/finance/categorie-de-prestation)
- [Client](/reference/ressources/finance/client)
- [Compte analytique](/reference/ressources/finance/compte-analytique)
- [Compte bancaire](/reference/ressources/finance/compte-bancaire)
- [Compte comptable](/reference/ressources/finance/compte-comptable)
- [Détail de balance](/reference/ressources/finance/detail-de-balance)
- [Détail de prestation](/reference/ressources/finance/detail-de-prestation)
- [Échéance](/reference/ressources/finance/echeance)
- [Export comptable](/reference/ressources/finance/export-comptable)
- [Export de prélèvements](/reference/ressources/finance/export-de-prelevements)
- [Facture](/reference/ressources/finance/facture)
- [Lien entre un Client et une Affaire](/reference/ressources/finance/client-pour-affaire)
- [Ligne de prélèvement](/reference/ressources/finance/ligne-de-prelevement)
- [Mandat SEPA](/reference/ressources/finance/mandat-sepa)
- [Modalité de paiement](/reference/ressources/finance/modalite-de-paiement)
- [Modalité de paiement d’une prestation](/reference/ressources/finance/modalite-de-paiement-d-une-prestation)
- [Nature du client](/reference/ressources/finance/nature-client)
- [Prestation](/reference/ressources/finance/prestation)
- [Prestation rattachée à une entité](/reference/ressources/finance/prestation-rattachee-a-une-entite)
- [Société de facturation](/reference/ressources/finance/societe-de-facturation)
- [Type de paiement](/reference/ressources/finance/type-de-paiement)

</div>

<div class="reference-index-univers">

#### Hérité {.univers style="--univers-couleur: var(--vp-c-text-3)"}

- [Entité juridique](/reference/ressources/herite/entite-juridique)

</div>

<div class="reference-index-univers">

#### Inscription {.univers style="--univers-couleur: #C2D994"}

- [Apprenant](/reference/ressources/inscription/apprenant)
- [Carte étudiante](/reference/ressources/inscription/carte-etudiante)
- [Commande de cartes](/reference/ressources/inscription/commande-de-cartes)
- [Démarche](/reference/ressources/inscription/demarche)
- [Démarche de titre de séjour](/reference/ressources/inscription/demarche-de-titre-de-sejour)
- [Détail de titre de séjour](/reference/ressources/inscription/detail-de-titre-de-sejour)
- [Domaine du diplôme](/reference/ressources/inscription/domaine-du-diplome)
- [État de démarche](/reference/ressources/inscription/etat-de-demarche)
- [État de titre de séjour](/reference/ressources/inscription/etat-de-titre-de-sejour)
- [Inscription](/reference/ressources/inscription/inscription)
- [Inscription à une période](/reference/ressources/inscription/inscription-a-une-periode)
- [Issue / État d’inscription](/reference/ressources/inscription/issue-etat-d-inscription)
- [Liaison entre un programme et le régime de l’apprenant](/reference/ressources/inscription/programme-regime)
- [Ligne de commande de cartes](/reference/ressources/inscription/ligne-de-commande-de-cartes)
- [Modèle de carte ISIC](/reference/ressources/inscription/modele-de-carte-isic)
- [Mutuelle](/reference/ressources/inscription/mutuelle)
- [Niveau de langue initial](/reference/ressources/inscription/niveau-de-langue-initial)
- [Origine](/reference/ressources/inscription/origine)
- [Parcours](/reference/ressources/inscription/parcours)
- [Période d’un parcours](/reference/ressources/inscription/periode-d-un-parcours)
- [Régime de l’apprenant](/reference/ressources/inscription/regime-de-l-apprenant)
- [Séquence d’un parcours](/reference/ressources/inscription/sequence-d-un-parcours)
- [Spécialité](/reference/ressources/inscription/specialite)
- [Tuteur](/reference/ressources/inscription/tuteur)
- [Type d’avertissement](/reference/ressources/inscription/type-d-avertissement)
- [Type de certification](/reference/ressources/inscription/type-de-certification)
- [Type de démarche](/reference/ressources/inscription/type-de-demarche)
- [Type de recrutement](/reference/ressources/inscription/type-de-recrutement)
- [Type de titre de séjour](/reference/ressources/inscription/type-de-titre-de-sejour)
- [Validité de carte](/reference/ressources/inscription/validite-de-carte)
- [Voie d’entrée](/reference/ressources/inscription/voie-d-entree)

</div>

<div class="reference-index-univers">

#### Pédagogie {.univers style="--univers-couleur: #F5A85C"}

- [Avertissement](/reference/ressources/pedagogie/avertissement)
- [Cours](/reference/ressources/pedagogie/cours)
- [Cours d’une séquence](/reference/ressources/pedagogie/cours-d-une-sequence)
- [Cours suivi en mobilité](/reference/ressources/pedagogie/cours-suivi-en-mobilite)
- [Cycle](/reference/ressources/pedagogie/cycle)
- [Décision du jury](/reference/ressources/pedagogie/decision-du-jury)
- [Département](/reference/ressources/pedagogie/departement)
- [Enseignant d’un cours](/reference/ressources/pedagogie/enseignant-d-un-cours)
- [Évaluation](/reference/ressources/pedagogie/evaluation)
- [Fiche RNCP](/reference/ressources/pedagogie/fiche-rncp)
- [Groupe](/reference/ressources/pedagogie/groupe)
- [Inscription à un cours](/reference/ressources/pedagogie/inscription-a-un-cours)
- [Inscription à un groupe](/reference/ressources/pedagogie/inscription-a-un-groupe)
- [Inscription à une séquence](/reference/ressources/pedagogie/inscription-a-une-sequence)
- [Module](/reference/ressources/pedagogie/module)
- [Motif d’absence](/reference/ressources/pedagogie/motif-d-absence)
- [Partenaire](/reference/ressources/pedagogie/partenaire)
- [Rattrapage](/reference/ressources/pedagogie/rattrapage)
- [Référence bibliographique](/reference/ressources/pedagogie/reference-bibliographique)
- [Référence ECTS](/reference/ressources/pedagogie/reference-ects)
- [Référent école](/reference/ressources/pedagogie/referent-ecole)
- [RNCP d'un programme](/reference/ressources/pedagogie/rncp-d-un-programme)
- [Séquence](/reference/ressources/pedagogie/sequence)
- [Séquence suivie en mobilité](/reference/ressources/pedagogie/sequence-suivie-en-mobilite)
- [Session de rattrapage](/reference/ressources/pedagogie/session-de-rattrapage)
- [Sous-séquence](/reference/ressources/pedagogie/sous-sequence)
- [Structure de cours](/reference/ressources/pedagogie/structure-de-cours)
- [Type de calcul](/reference/ressources/pedagogie/type-de-calcul)
- [Type de projet](/reference/ressources/pedagogie/type-de-projet)
- [Type de séquence](/reference/ressources/pedagogie/type-de-sequence)

</div>

<div class="reference-index-univers">

#### Planification {.univers style="--univers-couleur: #263F53"}

- [Événement commun](/reference/ressources/planification/evenement-commun)
- [Événement du calendrier](/reference/ressources/planification/evenement-du-calendrier)
- [Examen](/reference/ressources/planification/examen)
- [Groupe d’une séance](/reference/ressources/planification/groupe-d-une-seance)
- [Répétition](/reference/ressources/planification/repetition)
- [Réservation](/reference/ressources/planification/reservation)
- [Ressource](/reference/ressources/planification/ressource)
- [Ressource d’événement du calendrier](/reference/ressources/planification/ressource-d-evenement)
- [Séance](/reference/ressources/planification/seance)
- [Travail à rendre](/reference/ressources/planification/travail-a-rendre)
- [Type d’événement du calendrier](/reference/ressources/planification/type-d-evenement)
- [Type de ressource](/reference/ressources/planification/type-de-ressource)

</div>

<div class="reference-index-univers">

#### Référentiel {.univers style="--univers-couleur: #82C92E"}

- [Algorithme de code des affaires](/reference/ressources/referentiel/algorithme-de-code-des-affaires)
- [Algorithme de code des apprenants](/reference/ressources/referentiel/algorithme-de-code-des-apprenants)
- [Algorithme de code des clients](/reference/ressources/referentiel/algorithme-de-code-des-clients)
- [Algorithme de code des conventions](/reference/ressources/referentiel/algorithme-de-code-des-conventions)
- [Algorithme de code des cours](/reference/ressources/referentiel/algorithme-de-code-des-cours)
- [Algorithme de code des dossiers de candidature](/reference/ressources/referentiel/algorithme-de-code-des-dossiers-de-candidature)
- [Algorithme de code des dossiers RH](/reference/ressources/referentiel/algorithme-de-code-des-dossiers-rh)
- [Algorithme de code des enseignants](/reference/ressources/referentiel/algorithme-de-code-des-enseignants)
- [Algorithme de code des factures](/reference/ressources/referentiel/algorithme-de-code-des-factures)
- [Algorithme de RUM](/reference/ressources/referentiel/algorithme-de-rum)
- [Baccalauréat](/reference/ressources/referentiel/baccalaureat)
- [Badgeuse](/reference/ressources/referentiel/badgeuse)
- [Bâtiment](/reference/ressources/referentiel/batiment)
- [Catégorie socioprofessionnelle](/reference/ressources/referentiel/categorie-socioprofessionnelle)
- [Continent](/reference/ressources/referentiel/continent)
- [Dernier diplôme](/reference/ressources/referentiel/dernier-diplome)
- [Destinataire](/reference/ressources/referentiel/destinataire)
- [Destinataire d’un e-mail sortant](/reference/ressources/referentiel/destinataire-d-un-e-mail-sortant)
- [Diplôme préparé](/reference/ressources/referentiel/diplome-prepare)
- [Domaine](/reference/ressources/referentiel/domaine)
- [E-mail sortant](/reference/ressources/referentiel/e-mail-sortant)
- [Échelon de bourse](/reference/ressources/referentiel/echelon-de-bourse)
- [Établissement](/reference/ressources/referentiel/etablissement)
- [Langue d’enseignement](/reference/ressources/referentiel/langue-d-enseignement)
- [Localisation d’une badgeuse](/reference/ressources/referentiel/localisation-d-une-badgeuse)
- [Mention](/reference/ressources/referentiel/mention)
- [Message](/reference/ressources/referentiel/message)
- [Mise en forme d’un message](/reference/ressources/referentiel/mise-en-forme-d-un-message)
- [Modalité de séance](/reference/ressources/referentiel/modalite-de-seance)
- [Modèle d’utilisateur](/reference/ressources/referentiel/modele-utilisateur)
- [Modèle de message](/reference/ressources/referentiel/modele-de-message)
- [Nature du tuteur](/reference/ressources/referentiel/nature-du-tuteur)
- [Niveau](/reference/ressources/referentiel/niveau)
- [Niveau d’enseignement](/reference/ressources/referentiel/niveau-d-enseignement)
- [Niveau du public](/reference/ressources/referentiel/niveau-du-public)
- [Passage de badge](/reference/ressources/referentiel/passage-de-badge)
- [Personnalisation de l’intranet](/reference/ressources/referentiel/personnalisation-de-l-intranet)
- [Pièce jointe](/reference/ressources/referentiel/piece-jointe)
- [Pièce jointe d’un e-mail sortant](/reference/ressources/referentiel/piece-jointe-d-un-e-mail-sortant)
- [Profil](/reference/ressources/referentiel/profil)
- [Profil d’un utilisateur](/reference/ressources/referentiel/profil-d-un-utilisateur)
- [Province](/reference/ressources/referentiel/province)
- [Questionnaire](/reference/ressources/referentiel/questionnaire)
- [Réponse à un questionnaire](/reference/ressources/referentiel/reponse-a-un-questionnaire)
- [Site](/reference/ressources/referentiel/site)
- [Situation précédente](/reference/ressources/referentiel/situation-precedente)
- [SMS](/reference/ressources/referentiel/sms)
- [Spécialité du baccalauréat](/reference/ressources/referentiel/specialite-du-baccalaureat)
- [Type d’évaluation](/reference/ressources/referentiel/type-d-evaluation)
- [Type de contrat](/reference/ressources/referentiel/type-de-contrat)
- [Type de message](/reference/ressources/referentiel/type-de-message)
- [Type de prépa](/reference/ressources/referentiel/type-de-prepa)
- [Type de référence bibliographique](/reference/ressources/referentiel/type-de-reference-bibliographique)
- [Type de salle](/reference/ressources/referentiel/type-de-salle)
- [Type de séance](/reference/ressources/referentiel/type-de-seance)
- [Type de signature](/reference/ressources/referentiel/type-de-signature)
- [Type de travaux](/reference/ressources/referentiel/type-de-travaux)
- [Université](/reference/ressources/referentiel/universite)
- [Webhook](/reference/ressources/referentiel/webhook)

</div>

<div class="reference-index-univers">

#### Relation entreprise {.univers style="--univers-couleur: #CC6E0A"}

- [Algorithme de code des comptes](/reference/ressources/relation-entreprise/algorithme-de-code-des-comptes)
- [Autre lieu de formation](/reference/ressources/relation-entreprise/autre-lieu-de-formation)
- [Compte](/reference/ressources/relation-entreprise/compte)
- [Contact](/reference/ressources/relation-entreprise/contact)
- [Convention](/reference/ressources/relation-entreprise/convention)
- [Dernière classe fréquentée](/reference/ressources/relation-entreprise/derniere-classe-frequentee)
- [Diplôme préparé en apprentissage](/reference/ressources/relation-entreprise/diplome-prepare-en-apprentissage)
- [Diplôme préparé en professionnalisation](/reference/ressources/relation-entreprise/diplome-prepare-en-professionnalisation)
- [Échéance d’apprentissage d’une convention](/reference/ressources/relation-entreprise/echeance-d-apprentissage-d-une-convention)
- [Échéance de convention](/reference/ressources/relation-entreprise/echeance-de-convention)
- [Échéance de facturation](/reference/ressources/relation-entreprise/echeance-de-facturation)
- [Échéance de facturation d’apprentissage](/reference/ressources/relation-entreprise/echeance-de-facturation-d-apprentissage)
- [Échéancier de facturation](/reference/ressources/relation-entreprise/echeancier-de-facturation)
- [Échéancier de facturation d’apprentissage](/reference/ressources/relation-entreprise/echeancier-de-facturation-d-apprentissage)
- [Entreprise](/reference/ressources/relation-entreprise/entreprise)
- [État de convention](/reference/ressources/relation-entreprise/etat-de-convention)
- [Événement CRM](/reference/ressources/relation-entreprise/evenement-crm)
- [Fonction exercée](/reference/ressources/relation-entreprise/fonction-exercee)
- [Forme juridique](/reference/ressources/relation-entreprise/forme-juridique)
- [Frais de formation](/reference/ressources/relation-entreprise/frais-de-formation)
- [Minimum social](/reference/ressources/relation-entreprise/minimum-social)
- [Mode contractuel](/reference/ressources/relation-entreprise/mode-contractuel)
- [Nature de contrat](/reference/ressources/relation-entreprise/nature-de-contrat)
- [Organisme financeur](/reference/ressources/relation-entreprise/organisme-financeur)
- [Organisme financeur d’une convention](/reference/ressources/relation-entreprise/organisme-financeur-d-une-convention)
- [Origine de contrat](/reference/ressources/relation-entreprise/origine-de-contrat)
- [Participation à un événement](/reference/ressources/relation-entreprise/participation-a-un-evenement)
- [Période de convention](/reference/ressources/relation-entreprise/periode-de-convention)
- [Période de facturation](/reference/ressources/relation-entreprise/periode-de-facturation)
- [Professionnel](/reference/ressources/relation-entreprise/professionnel)
- [Provenance de l’offre](/reference/ressources/relation-entreprise/provenance-de-l-offre)
- [Qualification visée en professionnalisation](/reference/ressources/relation-entreprise/qualification-visee-en-professionnalisation)
- [Rémunération de l’apprenant](/reference/ressources/relation-entreprise/remuneration)
- [Rythme d’apprentissage](/reference/ressources/relation-entreprise/rythme-d-apprentissage)
- [Rythme de professionnalisation](/reference/ressources/relation-entreprise/rythme-de-professionnalisation)
- [Situation avant le contrat d’apprentissage](/reference/ressources/relation-entreprise/situation-avant-le-contrat-d-apprentissage)
- [Situation avant le contrat de professionnalisation](/reference/ressources/relation-entreprise/situation-avant-le-contrat-de-professionnalisation)
- [Spécialité de professionnalisation](/reference/ressources/relation-entreprise/specialite-de-professionnalisation)
- [Spécificité de l’employeur](/reference/ressources/relation-entreprise/specificite-de-l-employeur)
- [Type d’employeur](/reference/ressources/relation-entreprise/type-d-employeur)
- [Type d’événement CRM](/reference/ressources/relation-entreprise/type-d-evenement-crm)
- [Type de contrat d’apprentissage](/reference/ressources/relation-entreprise/type-de-contrat-d-apprentissage)
- [Type de contrat de professionnalisation](/reference/ressources/relation-entreprise/type-de-contrat-de-professionnalisation)
- [Type de convention](/reference/ressources/relation-entreprise/type-de-convention)
- [Type de convention d’un programme](/reference/ressources/relation-entreprise/type-de-convention-d-un-programme)
- [Type de dérogation](/reference/ressources/relation-entreprise/type-de-derogation)
- [Type de frais de formation](/reference/ressources/relation-entreprise/type-de-frais-de-formation)

</div>

<div class="reference-index-univers">

#### Sélection {.univers style="--univers-couleur: var(--vp-c-text-3)"}

- [Adresse](/reference/ressources/selection/adresse)
- [Baccalauréat](/reference/ressources/selection/baccalaureat)
- [Barre d’admission](/reference/ressources/selection/barre-d-admission)
- [Candidat](/reference/ressources/selection/candidat)
- [Catégorie socioprofessionnelle](/reference/ressources/selection/categorie-socioprofessionnelle)
- [Centre d’examen](/reference/ressources/selection/centre-d-examen)
- [Civilité](/reference/ressources/selection/civilite)
- [Cohorte](/reference/ressources/selection/cohorte)
- [Concours](/reference/ressources/selection/concours)
- [Continent](/reference/ressources/selection/continent)
- [Convocation](/reference/ressources/selection/convocation)
- [Domaine](/reference/ressources/selection/domaine)
- [E-mail](/reference/ressources/selection/e-mail)
- [École](/reference/ressources/selection/ecole)
- [Entreprise](/reference/ressources/selection/entreprise)
- [Épreuve](/reference/ressources/selection/epreuve)
- [Épreuve d’un juré](/reference/ressources/selection/epreuve-d-un-jure)
- [Épreuve d’une école](/reference/ressources/selection/epreuve-d-une-ecole)
- [Épreuve d’une journée d’épreuves](/reference/ressources/selection/epreuve-d-une-journee-d-epreuves)
- [Harmonisation](/reference/ressources/selection/harmonisation)
- [Journée d’épreuves](/reference/ressources/selection/journee-d-epreuves)
- [Juré](/reference/ressources/selection/jure)
- [Jury](/reference/ressources/selection/jury)
- [Langue](/reference/ressources/selection/langue)
- [Lycée](/reference/ressources/selection/lycee)
- [Mention](/reference/ressources/selection/mention)
- [Nationalité](/reference/ressources/selection/nationalite)
- [Niveau](/reference/ressources/selection/niveau)
- [Note](/reference/ressources/selection/note)
- [Objet](/reference/ressources/selection/objet)
- [Passage](/reference/ressources/selection/passage)
- [Pause](/reference/ressources/selection/pause)
- [Pays](/reference/ressources/selection/pays)
- [Questionnaire](/reference/ressources/selection/questionnaire)
- [Référence externe](/reference/ressources/selection/reference-externe)
- [Réponse à un questionnaire](/reference/ressources/selection/reponse-a-un-questionnaire)
- [Résultat d’épreuve](/reference/ressources/selection/resultat-d-epreuve)
- [Salle](/reference/ressources/selection/salle)
- [Session](/reference/ressources/selection/session)
- [Statut](/reference/ressources/selection/statut)
- [Téléphone](/reference/ressources/selection/telephone)
- [Type d’épreuve](/reference/ressources/selection/type-d-epreuve)
- [Type de concours](/reference/ressources/selection/type-de-concours)
- [Type de juré](/reference/ressources/selection/type-de-jure)
- [Validation](/reference/ressources/selection/validation)
- [Vœu de juré](/reference/ressources/selection/voeu-de-jure)

</div>

</ReferenceIndex>

<!-- reference:index:end -->

## Correspondance des noms d’entités hérités

À plusieurs occasions lors de l’interfaçage avec le logiciel, il vous sera nécessaire de pouvoir faire correspondre le
nom hérité de l’entité, de la forme `univers.T_NOM_ENTITE` avec le point de terminaison correspondant dans l’API.

La [table des correspondances](/reference/correspondance-entites-noms-herites) donne, pour chaque nom hérité, le point
de terminaison de l’API.

## Cas d’usage

### Global

- [Créer un nouvel utilisateur](/reference/cas-d-usage/creer-un-nouvel-utilisateur) 
- [Téléverser un document](/reference/cas-d-usage/televerser-un-document)

### Admission

- [Créer un nouveau dossier de candidature](/reference/cas-d-usage/creer-un-nouveau-dossier-de-candidature)
- [Récupérer les données financières du dossier de candidature](/reference/cas-d-usage/recuperer-les-donnees-financieres-du-dossier-de-candidature)

### Inscription

- [Créer un nouveau dossier d’inscription](/reference/cas-d-usage/creer-un-nouveau-dossier-d-inscription)
- [Récupérer les notes d’un apprenant](/reference/cas-d-usage/recuperer-les-notes-d-un-apprenant)

### Planification

- [Modifier un événement du calendrier](/reference/cas-d-usage/modifier-un-evenement-du-calendrier)

### Relation entreprise

- [Créer une nouvelle convention](/reference/cas-d-usage/creer-une-nouvelle-convention)