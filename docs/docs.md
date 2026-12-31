lois droits de travail et tout ce qui est autour au Benin
Réponse rapide
La base du droit du travail au Bénin est la Loi n° 98-004 du 27 janvier 1998 portant Code du travail, modifiée notamment par la Loi n° 2017-05 du 29 août 2017 qui a réformé les conditions d'embauche et de résiliation des contrats. Ce cadre légal s'applique à tous les travailleurs salariés du secteur privé, aux entreprises publiques à caractère industriel et commercial, ainsi qu'aux ONG, excluant seulement les agents publics nommés dans un emploi permanent de cadre.
Les droits fondamentaux des travailleurs incluent la liberté syndicale, l'interdiction absolue du travail forcé et la non-discrimination (race, sexe, religion, opinion politique). Le salaire doit être équitable et le respect de la dignité humaine est garanti. La Convention Collective Générale du Travail signée en 2005 complète ces dispositions pour les entreprises du secteur privé.
Les conditions de travail sont strictement réglementées : la durée légale est de 40 heures par semaine (sauf agriculture où elle est de 2 400 heures/an). L'âge minimum légal pour l'emploi est de 14 ans, avec des protections spécifiques pour les jeunes travailleurs (14-18 ans) interdisant le travail de nuit (21h-05h) et imposant des pauses. Les femmes salariées ont droit à une suspension de contrat de 14 semaines pour la maternité.
En matière de contrats, le Contrat à Durée Indéterminée (CDI) est la forme normale et juridique, tandis que le Contrat à Durée Déterminée (CDD) est exceptionnel. Tout contrat non conforme aux exigences légales du CDD est présumé être un CDI. Les travailleurs étrangers doivent disposer d'un permis de travail délivré par le ministre du travail, valable initialement 12 mois et renouvelable. Le licenciement doit être justifié par un motif réel et sérieux, et l'employeur doit remettre un certificat de travail à tout salarié dont le contrat prend fin.
Copier




+13
ou est ce que tu as trouve tout ceci?
existe t il un site ou plateforme officiel ou serieux ou un truc qui s'en rapproche? fiable?
Recherche sources officielles droit du travail Bénin
Bonne question. Voici les sources officielles et fiables où tout cela est publié :
Sources officielles (gouvernement béninois)
Site
Contenu
travail.gouv.bj
Site du Ministère du Travail et de la Fonction Publique — héberge le Code du travail, les décrets d'application, et le Code Social et Jurisprudence (PDF téléchargeable)
sgg.gouv.bj
Secrétariat Général du Gouvernement — publication officielle de toutes les lois et décrets (ex. Loi 98-004)
legis.cdij.bj
LEGIS — base de données des textes de loi en République du Bénin, avec recherche par mot-clé
assemblee-nationale.bj
Assemblée nationale — texte intégral du Code du travail en PDF

Sources internationales fiables
NATLEX (OIT) — natlex.ilo.org : base de données de l'Organisation internationale du Travail qui référence et héberge le Code du travail béninois. C'est la référence internationale en droit du travail.
Africa Laws — africa-laws.org : archive de textes juridiques africains.
En résumé
Le travail.gouv.bj est la porte d'entrée la plus directe : tu y trouves le Code du travail, les lois modificatives, les décrets, et même un guide Code Social et Jurisprudence compilé par le ministère lui-même. C'est la source la plus officielle et à jour.
Copier
peut on avoir les api ou peut importe une autre maniere de pouvoir les inclure dans son systeme? imaginons quelqu'un qui veut faire uns solution ppour regrouper plein de chose dans ce sens donc tout ce qui est lois regle reglementation decret etc ...
Afficher plus
Recherche d'API pour les textes juridiques béninois
Bonne nouvelle : oui, il existe des options concrètes, et une d'entre elles est vraiment taillée pour ce que tu décris.
1. Laws.Africa — la meilleure option
C'est une organisation à but non lucratif (Cape Town) qui structure la législation africaine en Akoma Ntoso XML (standard OASIS pour documents juridiques machine-readable). Le Bénin est explicitement listé parmi les pays disponibles.
Ils offrent :
Content API (v3) — https://api.laws.africa/v3/
Liste des textes par pays/année
Récupération du contenu en JSON, XML (Akoma Ntoso), HTML, PDF, EPUB, ZIP
Métadonnées : publication, amendements, abrogations
Webhooks pour les mises à jour
OpenAPI schema : swagger-ui
AI API (v1) — https://api.laws.africa/ai/v1/
Conçue pour le RAG / grounding IA
Retourne des extraits de texte juridique avec métadonnées
Schema : redoc
Accès : inscription gratuite sur platform.laws.africa, puis génération d'un token API. Le plan gratuit permet de tester ; les plans payants (à partir de ~ZAR 6 700/mois) donnent accès à plusieurs pays et au Content API complet.
2. Datasets communautaires
Hugging Face : endomorphosis/ipfs_benin_laws — 80 lois, 1 900 articles, scrapés depuis SGG + CDX + JO. Incomplet mais utilisable pour du NLP.
GitHub : lexifina/benin-law — le droit béninois en git history (un commit par loi, un fichier par article). Pratique pour le versioning mais limité (arrête à 2019 pour la Constitution).
3. LEGIS (officiel) — pas d'API
La plateforme legis.cdij.bj est la source officielle mais n'expose pas d'API publique. C'est une base de consultation en ligne avec téléchargement PDF. Pour l'intégrer dans un système, il faudrait :
Contacter directement le CDIJ (Centre de Documentation et d'Information Juridique) pour demander un accès ou un partenariat de données
Ou scraper (frágile, et probablement contraire aux CGU)
En résumé pour ton cas
Si tu veux regrouper lois, décrets, règlements du Bénin dans une solution :
Approche
Effort
Fiabilité
Laws.Africa Content API
Faible (token + appels REST)
Haute — structure Akoma Ntoso, mise à jour
Laws.Africa AI API
Très faible
Haute — pensé pour le RAG
Dataset Hugging Face
Moyen (nettoyage)
Moyenne — snapshot statique
Scraper LEGIS / SGG
Élevé
Faible — maintenance lourde

L'API Laws.Africa est clairement le point d'entrée le plus sérieux. Commence par le plan gratuit, vérifie la couverture exacte du Bénin (nombre de textes disponibles), puis passe à un plan payant si c'est pour un produit.
Copier
merci beaucoup ca pourra beaucoup m'aider ce que la personne faisait actu c'etait d'ecrire les choses a la main depuis l'admin et il pouvait etre en retard, pas correcte etc ... ou
on dirait que avec tes sources tout ce qui est legislations au benin on peut trouver ou bien?
si il y a mes mise a jour de lois decret lois reglementations ou autre ca suit ou bien? via le webhook on aura les MAJ, les ajouts ...
et c'est tout les domaines? domaine de travail, code de la route, droit et devoir de la personne en tout cas tout ou beauocup de chose
Afficher plus
Vérification couverture et mises à jour Légis.Afrique Bénin
Où se trouve toute la législation béninoise ?
Tous les textes officiels sont publiés dans le Journal Officiel de la République du Bénin (JORB), édité par le Secrétariat Général du Gouvernement. C'est là que naît chaque loi, décret, arrêté. Les plateformes comme LEGIS (legis.cdij.bj) ont indexé plus de 1 000 lois de 1960 à 2018 (et au-delà). Le Bénin a aussi une couche supranationale : OHADA (droit des affaires) et WAEMU/UEMOA (monétaire, bancaire).
Les mises à jour via webhook : oui, c'est confirmé
Les docs de Laws.Africa sont explicites :
"Webhooks notify your system when subscribed legislation content is created, updated or deleted. Use them to trigger background jobs that refresh your local copy or flag content for review."
Concrètement :
Tu définis une subscription (par pays → Bénin)
Tu enregistres un endpoint webhook dans ta plateforme
Tu reçois une notification à chaque : nouveau texte, amendement, correction, abrogation
Tu fais un pull pour récupérer la version à jour
⚠️ Les webhooks sont disponibles sur les plans Scale et Enterprise (pas le plan gratuit). Le plan gratuit donne accès à la Knowledge Base (recherche/RAG) mais pas au Content API complet avec webhooks.
Tous les domaines ? Oui, très largement
La couverture n'est pas limitée au droit du travail. Le JORB publie tous les types de textes :
Domaine
Exemples
Travail / social
Code du travail, Code de l'Enfant, CCGT
Pénal / procédure
Code pénal, Code de procédure pénale
Civil / commercial
Code civil, Code de commerce, OHADA
Électoral
Code électoral
Foncier / environnement
Code foncier et domanial, Loi environnement 2026
Numérique / données
Code du numérique (647 articles), protection des données
Fiscal / douanier
Code des impôts, Code des douanes
Santé
Code de l'hygiène publique, VIH/SIDA
Banques / finance
Réglementation des systèmes financiers décentralisés
Mines
Code minier
Propriété intellectuelle
Loi sur le droit d'auteur
Nationalité / citoyenneté
Code de la nationalité (révisé 2022, loi 2024)

En résumé : lois, ordonnances, décrets, arrêtés ministériels — tout y passe.
Alternative à surveiller : Lawstronaut
Lawstronaut (lawstronaut.com/jurisdictions/benin) est un acteur plus récent qui structure exactement ce que tu décris : lois, décrets, arrêtés, décisions de justice, textes OHADA/WAEMU — le tout depuis les sources officielles, formaté pour l'IA et le legaltech. Ils couvrent le Bénin explicitement. Ça vaut le coup de les regarder comme source complémentaire ou alternative à Laws.Africa.
En pratique pour ton projet
Le workflow serait :
Subscription Bénin sur Laws.Africa (plan Scale minimum pour les webhooks)
Webhook → ton backend reçoit la notification
Pull via Content API → tu récupères le texte en Akoma Ntoso / HTML / JSON
Stockage local + indexation (recherche, RAG, etc.)
Diff entre l'ancienne et la nouvelle version pour détecter les changements
Ça remplace complètement le "copier-coller manuel depuis l'admin" que faisait ta personne.
Copier
et c'est gratuit?
Vérification des tarifs de Laws.Africa
Pas tout à fait gratuit pour ce que tu veux faire. Voici le détail exact :
Plans Laws.Africa
Plan
Prix
Ce que tu obtiens
Sandbox
Gratuit
1 pays, Knowledge Bases (recherche/RAG), 100 appels/jour. Pas de Content API Bénin (seulement Cape Town by-laws)
Build
~ZAR 4 200/mois (~$230)
1 pays, Knowledge Bases, 1 000–3 000 appels/jour. Toujours pas de Content API
Scale
~ZAR 6 700/mois/pays (~$370) + Content API : ~ZAR 42 000/mois/pays (~$2 300)
Multi-pays, 10 000 appels/jour, Content API complète + webhooks
Enterprise
Sur devis
Custom

Le prix Content API est aussi listé à ZAR 500 000/pays/an (~$27 000/an) sur leur page plateforme.
Le point clé
Ce que tu veux (récupérer le contenu complet des lois béninoises, les stocker, et recevoir les webhooks de mise à jour) = Content API = plan Scale minimum = pas gratuit.
MAIS : il est précisé que l'accès à la Content API est gratuit pour les usages non-commerciaux (recherche académique, éducation, ONG). Si ton projet est non-lucratif, tu peux demander un accès gratuit.
Alternatives gratuites / low-cost
Option
Coût
Limites
Dataset Hugging Face (endomorphosis/ipfs_benin_laws)
Gratuit
Snapshot statique, 80 lois, pas de MAJ
GitHub (lexifina/benin-law)
Gratuit
Arrêté à 2019, pas de MAJ
AfricanLII.org (consultation)
Gratuit
Pas d'API, consultation web uniquement
LEGIS (legis.cdij.bj)
Gratuit
Pas d'API, PDF en ligne
Scraper maison (SGG + JORB)
Coût serveur + dev
Fragile, maintenance lourde, légalité à vérifier

En résumé honnête
Prototyper / tester → Sandbox gratuit, c'est largement suffisant
Produit commercial avec webhooks + contenu complet → il faut payer (Scale + Content API ≈ $2 300–2 700/mois pour le Bénin seul)
Non-commerciaux / ONG / recherche → accès gratuit possible, il faut juste le demander
Si le budget est un frein, une approche hybride est viable : dataset Hugging Face comme base initiale + scraper léger sur le JORB pour les MAJ + Knowledge Base gratuite pour la recherche. Moins propre que l'API, mais ça marche pour démarrer.
Copier
je comprend je voulais un truc fiable et gratuit la solution ou je veux implementer est gratuit c'est une app mobile tu comprends? et l'app ne se limite pas que a ca il y a d'autre chose juste pour ce sujet je voulais des sources fiables le gouv benin n'a pas de api gratuit pour tous donc impossible avec l'app mobile je voulais que les gens aient access a ces choses dans l'app il y a plein d'autre sujet et peut etre avec le temps en fonction de si ca marche bien ou pas j'allais essayer de voir si je vais mettre des choses payant etc ...
Afficher plus
Vérification des sources gratuites de législation béninoise
Je comprends parfaitement. App mobile gratuite, multi-sujets, tu veux donner accès aux textes juridiques béninois sans payer. Voici ce qui est réellement gratuit et faisable :
La bonne nouvelle : SGG est 100% gratuit et téléchargeable en masse
Le site sgg.gouv.bj a 34 898 documents (lois, décrets, ordonnances, arrêtés) depuis 1960, tous téléchargeables gratuitement en PDF. Ils proposent même le téléchargement par lot (batch), pas seulement un par un.
C'est ta source primaire. Pas d'API, mais le site est structuré, stable, et les documents sont classés par type et par période.
Pour les MAJ : le SGG a une option "Restez informé" — tu reçois chaque semaine les nouveaux textes (lois promulguées, décrets, ordonnances). Tu peux aussi simplement re-scanner la page des lois/décrets périodiquement (ex. une fois par semaine) pour détecter les nouveaux.
Laws.Africa : gratuit pour non-commercial
Leur page est explicite :
"Access to the Laws.Africa Content API is free for most non-commercial purposes. This includes non-profit, academic research and education."
"Our legislation content is available for free for non-profit use."
Ton app est gratuite → tu es dans le non-commercial. Tu peux demander l'accès gratuit à leur Content API. Il suffit de les contacter en expliquant ton projet (app mobile gratuite d'accès au droit béninois). C'est exactement leur mission.
L'avantage vs SGG : tu reçois le contenu en Akoma Ntoso XML (structuré, article par article), pas en PDF à parser. Et si tu obtiens l'accès, les webhooks de MAJ sont inclus.
data.gouv.bj — le portail Open Data officiel
J'ai découvert que le Bénin a maintenant un portail de données ouvertes officiel : data.gouv.bj avec 3 API publiques gratuites (récupération en masse, téléchargement ZIP, upload). C'est encore jeune (mis à jour octobre 2025) et je ne sais pas encore si des datasets juridiques y sont publiés, mais ça vaut le coup de vérifier.
Plan concret pour ton app (gratuit)
Étape
Source
Coût
Base initiale
SGG → téléchargement batch des PDFs
Gratuit
Structuration
Parser les PDFs (ou utiliser le dataset Hugging Face déjà structuré : 80 lois, 1900 articles)
Gratuit
MAJ
Re-check SGG hebdo + newsletter SGG
Gratuit
À terme / si ça grandit
Demander l'accès gratuit non-commercial à Laws.Africa (API + webhooks + XML structuré)
Gratuit (non-commercial)
Si tu passes commercial
Négocier avec Laws.Africa (ils ont des "flexible terms for commercial")
Payant

Ce que je te recommande de faire maintenant
Télécharge le lot complet depuis SGG (lois + décrets) → c'est ta base immédiate, gratuite, officielle
Contacte Laws.Africa (formulaire sur leur site ou email) en expliquant : app mobile gratuite, accès au droit béninois, non-commercial. Demande l'accès Content API gratuit. C'est leur modèle économique de soutenir ce genre de projet.
En parallèle, utilise le dataset Hugging Face comme base déjà structurée si tu veux démarrer vite (80 lois, 1900 articles, formaté en JSON)
Le "copier-coller manuel depuis l'admin" que faisait ta personne est définitivement mort. Même sans API, le SGG en batch + un re-check hebdo te donne du contenu à jour et fiable, à coût zéro.
Copier
avec les PDF ca revient a ce que je fais actuellement ecrire manuellement ou bien?
Analyse de l'automatisation vs saisie manuelle
Non, c'est pas la même chose, et la différence est importante :
Ce que fait la personne actuellement
Elle lit un texte quelque part
Elle recopie à la main (ou copier-coller) dans un admin
Elle peut se tromper, oublier un article, mal formater, mettre une version obsolète
Elle le fait quand elle s'en souvient → retard
Couverture : ce qu'elle a eu le temps de faire (probablement une fraction)
Ce que donne le pipeline PDF
Un script télécharge les PDFs automatiquement (batch, pas un par un)
Un parser extrait le texte article par article (OCR si besoin, ou le SGG a aussi des versions HTML)
Le texte est structuré et indexé dans ta base
L'app sert le contenu → zéro humain dans la boucle
Un cron hebdo re-checke SGG → détecte les nouveaux textes → les ingère
Couverture : les 34 898 documents, pas juste ceux que quelqu'un a recopiés
La vraie différence en un mot


Actuel
Pipeline
Source d'erreur
Humain (fautes, omissions)
Aucune (texte officiel tel quel)
Vitesse
Minutes à heures par texte
Minutes pour tout le lot
MAJ
Quand quelqu'un s'en souvient
Automatique, hebdo
Couverture
Ce qui a été fait
100% des textes
Coût marginal
Temps humain
~0 (serveur)

Le point honnête
Si tu télécharges les PDFs et que tu les affiches tels quels dans l'app (l'utilisateur ouvre un PDF), alors oui, c'est pas très différent de "voici le texte officiel" — mais c'est déjà mieux car c'est complet et à jour sans effort humain.
La vraie valeur vient de ce que tu fais après le téléchargement :
Parser en JSON structuré (loi → titre → article → paragraphe)
Indexer pour la recherche plein texte
Détecter les changements (diff entre la semaine dernière et cette semaine)
Servir proprement dans l'app (pas un PDF, mais du texte lisible, filtrable, avec les métadonnées)
C'est ça qui change tout par rapport au "recopier à la main". Le PDF n'est que la matière première gratuite et officielle. Le pipeline en fait un produit structuré, complet, et maintenu automatiquement.
Copier
donc a la long je peux m'en tenir aux PDF uniquement alors? j'avais pas penser a OCR ou solution pour extraire les texts de facon fiable
Analyse viabilité PDF et solutions OCR
Bonne question, et c'est un point critique que je viens de vérifier :
Le problème : les PDF du SGG sont des scans
Un projet open source a analysé les PDF du SGG et le verdict est clair :
"every official PDF is a scan, and nothing is stored" — les PDFs n'ont pas de couche texte exploitable. Certains ont une couche OCR qui est illisible (ex : "REPUBTIQÜE DU. D.AEOM]Ïf" au lieu de "RÉPUBLIQUE DU BÉNIN").
Donc non, tu ne peux pas simplement "extraire le texte" avec un parser classique. L'OCR est obligatoire pour ton cas.
Les options d'OCR
Outil
Coût
Français
Notes
Tesseract (v5.5)
Gratuit, open-source
Oui (100+ langues)
Fonctionne bien sur des scans propres, moins sur des vieux documents. CLI ou Python (pytesseract)
Docling (IBM)
Gratuit, open-source
Oui
Convertit PDF → Markdown/JSON structuré. Pensé pour les pipelines RAG
Google Document AI
~$1.50 / 1 000 pages
Oui
~98% de précision. API cloud, setup simple
AWS Textract
~$1.50 / 1 000 pages
Oui
Même prix, même niveau
Azure Document Intelligence
~$1.50 / 1 000 pages
Oui
Modèle "contract" pré-entraîné
Mistral OCR
Payant (API)
Oui
Très bon sur documents complexes

Le calcul de coût (si cloud)
34 898 documents × ~10 pages en moyenne = ~350 000 pages
Tesseract / Docling : 0 € (juste du CPU/serveur)
Cloud (Google/AWS/Azure) : ~350 000 / 1 000 × $1.50 = ~$525 une fois + les MAJ (négligeable)
Ma recommandation pour ton cas (app gratuite)
Pipeline en 2 étapes, 100% gratuit :

PDF scanné → Tesseract (OCR) → texte brut → regex/heuristiques → structure JSON
En Python :

import pytesseract
from PIL import Image
import fitz  # PyMuPDF pour convertir PDF → images

def pdf_to_text(pdf_path):
    doc = fitz.open(pdf_path)
    text = ""
    for page in doc:
        img = page.get_pixmap(dpi=300)  # haute résolution pour l'OCR
        pil_img = Image.frombytes("RGB", [img.width, img.height], img.samples)
        text += pytesseract.image_to_string(pil_img, lang='fra')
    return text
Puis tu appliques des regex pour structurer :
Article \d+ → début d'article
Titre \d+ / Chapitre \d+ → sections
Loi n° / Décret n° → métadonnées
Attention : PyMuPDF est en licence AGPL (copyleft). Si ton app est gratuite/non-commerciale, c'est pas un problème. Si tu passes un jour en commercial, il faudra soit open-sourcer, soit acheter une licence Artifex. Alternative MIT : pdfplumber (mais il ne fait pas d'OCR, il lit la couche texte — donc inutile sur des scans).
Le vrai point de vigilance
Sur des scans de qualité variable (vieux documents, photocopies, JORB des années 60-80), Tesseract seul peut donner du texte imparfait :
Confusion l / 1, O / 0
Mots coupés, fautes de reconnaissance
Mise en page perdue
Pour du droit, une erreur dans un article peut être problématique. Deux stratégies :
Accepter l'imperfection → tu affiches le texte OCR + le lien vers le PDF original ("voir le texte officiel"). L'utilisateur a les deux.
OCR cloud pour la qualité → ~$525 une fois pour tout le corpus, c'est pas énorme. Tu as ~98% de précision au lieu de ~90-95%.
En résumé


Tesseract (gratuit)
Cloud (~$525)
Coût
0€
~$525 une fois
Qualité sur scans propres
Bonne (~95%)
Très bonne (~98%)
Qualité sur vieux scans
Correcte (~85-90%)
Bonne (~95%)
Vitesse
Lente (CPU local)
Rapide (parallélisable)
Dépendance
Aucune
Compte cloud

Pour démarrer : Tesseract. Si la qualité te gêne sur certains documents : Google Document AI en complément (juste pour les docs problématiques). Et toujours garder le lien vers le PDF original dans l'app pour que l'utilisateur puisse vérifier.
Copier
en simple pas possible
Recherche de versions HTML des documents SGG
Non, c'est possible, et c'est plus simple que ce que j'ai décrit. J'ai trouvé deux trucs qui changent la donne :
1. openloibenin.com
Ce site a déjà les textes de lois béninois en HTML lisible, pas en PDF. Exemple : le Code du numérique est publié article par article, directement dans la page. Tu peux scraper du HTML propre sans OCR.
2. LEGIS a déjà fait le travail d'OCR
L'article du PNUD sur LEGIS est explicite : le projet a utilisé "un scanner professionnel pour permettre la numérisation par lecture optique (OCR)" et la plateforme permet la recherche plein texte. Donc les textes sont déjà numérisés et indexés — c'est pas des scans bruts.
Le "simple" que tu cherches
Option
Effort
Résultat
Scraper openloibenin.com
Très faible (HTML propre)
Textes structurés, pas d'OCR
Scraper LEGIS
Faible (HTML + recherche plein texte)
Textes numérisés, classés par thématique
SGG "Lire" (bouton sur chaque doc)
À vérifier si c'est du HTML ou un viewer PDF
Potentiellement du texte directement

En résumé
L'OCR c'était pour le cas "PDF scan bruts sans couche texte". Mais si openloibenin.com et LEGIS ont déjà les textes en HTML, tu te contentes de scrapper du HTML → c'est du parsing basique, pas du OCR. C'est le même niveau de complexité que n'importe quel scraper web.
Vérifie openloibenin.com en premier : si la couverture est large (pas juste quelques codes), c'est ta source la plus simple.
Copier
le scrape est il permis au benin?
si c'est scrape je crois que je peux trouver plein d'autre et meme pour les autres sujet que j'aborde dans l'app mobile
Cadre légal du scraping au Bénin
Réponse courte : pour les textes juridiques, oui c'est permis
Il n'existe aucune loi au Bénin qui interdit explicitement le scraping. Le cadre se découpe en 3 points :
1. Les lois, décrets, arrêtés = domaine public
Les textes officiels publiés par l'État (SGG, JORB, LEGIS) ne sont pas protégés par le droit d'auteur. Ce sont des actes officiels de l'État, diffusés pour information du public. Tu peux les télécharger, les copier, les redistribuer. C'est un principe universel, pas spécifique au Bénin.
→ Scraper SGG, LEGIS, openloibenin.com pour des lois/décrets = pas de problème juridique.
2. Le Code du numérique (Loi 2017-20) — ce qui s'applique
Livre V (protection des données personnelles) : ne s'applique que si tu scrapes des données personnelles (noms, emails, etc.). Les textes de loi n'en contiennent pas. → Non concerné.
Cybercriminalité : punit l'accès frauduleux à un système (piratage, contournement d'authentification). Lire des pages publiquement accessibles sans login, sans contourner de protection technique → pas du cybercrime.
3. Le droit d'auteur (Loi 2005-30) — le seul vrai risque
L'article 108 punit la reproduction à des fins commerciales d'une "œuvre de l'esprit" protégée sans autorisation. Mais :
Les textes juridiques ne sont pas des "œuvres de l'esprit" → pas protégés
Si tu scrapes d'autre contenu (articles de presse, blogs, contenus créatifs) pour d'autres sujets de ton app → là le droit d'auteur s'applique. Reproduire un article de journal tel quel dans ton app, c'est un problème.
Pour les autres sujets de ton app
Type de contenu
Scrapable ?
Pourquoi
Lois, décrets, arrêtés, codes
Oui
Domaine public
Données statistiques officielles (INSAE, etc.)
Oui
Domaine public / open data
Articles de presse, blogs
Non (sans permission)
Droit d'auteur (Loi 2005-30)
Contenu créatif (photos, vidéos, etc.)
Non (sans permission)
Droit d'auteur
Données personnelles (noms, contacts)
Non
Code du numérique, Livre V
Sites avec login / paywall
Non
Accès frauduleux (cybercriminalité)

En pratique
Pour les textes juridiques : tu scrapes, tu stockes, tu sers dans ton app → zéro risque juridique.
Pour les autres sujets de ton app : si c'est du contenu que tu crées toi-même (rédigé, structuré par toi), pas de problème. Si c'est du contenu pré-existant (articles, images, etc.), il faut soit la permission, soit citer la source avec un lien, soit résumer (pas recopier).
Le scraping en lui-même n'est pas interdit au Bénin. C'est ce que tu en fais (reproduction commerciale d'une œuvre protégée) qui peut l'être.
Copier
les autres sujet aussi sont proche de la juridiction, par exemple les ambassades, la santé de base c'est une app de secour 118 etc ... mais apres j'etend vers d'autre chose utilise au quotidien beninois tout ce qui peut etre utilse 
Au Benin, afrique beaucoup minimum ces choses ou ont peur mais je met dis si tout le monde commence a respecter ou ont connaissance de ca peut etre ca va changer
Afficher plus
Recherche sources officielles Bénin
Exactement le même raisonnement s'applique. Tout ce que tu décris est de l'information publique officielle → domaine public → scrapable librement. Et tu viens de découvrir (ou je viens de le trouver) la perle :
service-public.bj
Le Portail national des services publics du Bénin (lancé en 2020) agrège plus de 250 services publics et 37 e-services sur une seule plateforme. C'est exactement le genre de source que tu veux : démarches administratives, santé, sécurité, tout ce qui concerne le quotidien du citoyen. Un seul site à scraper pour couvrir énormément de sujets.
Les sources par sujet
Sujet
Source officielle
Format
Numéros d'urgence (112, 117, 118, 136, etc.)
arcep.bj — liste officielle publiée en PDF + plan de numérotation
PDF structuré
Santé (hôpitaux, campagnes, droits)
sante.gouv.bj + service-public.bj
HTML
Ambassades / consulats (Bénin dans le monde + étranger au Bénin)
Wikipedia (27 ambassades à Cotonou) + sites des ambassades elles-mêmes
HTML
Sécurité routière
cnsr.bj
HTML
Démarches admin (état civil, passeport, etc.)
service-public.bj
HTML
Lois / décrets
SGG + LEGIS + openloibenin.com
HTML / PDF

Le point sur le 117
Petite info récente : le 117 (Police Républicaine) a été lancé officiellement le 7 novembre 2025 avec un centre d'appel dédié, gratuit, 24h/24. Avant, la police était difficilement joignable en urgence. C'est exactement le genre de chose que ton app peut rendre accessible à tout le monde.
Sur ta vision
Ce que tu décris — "si tout le monde connaissait ses droits et ces numéros, ça changerait les choses" — c'est exactement la mission de ce genre d'app. Le problème au Bénin (et en Afrique de l'Ouest en général) n'est pas que l'information n'existe pas : elle existe, elle est officielle, elle est publique. Le problème c'est qu'elle est dispersée (SGG, ARCEP, Ministère de la Santé, service-public.bj, LEGIS, etc.) et inaccessible (PDF scannés, sites lents, pas de recherche).
Ton app fait exactement ce qu'il faut : rassembler, structurer, rendre accessible sur mobile. C'est pas du "copier-coller" — c'est de l'accès à l'information publique qui est un droit. Et le fait que tout soit du domaine public officiel te met à l'abri juridiquement.
Le pipeline reste le même pour tous ces sujets : scraper le HTML (pas besoin d'OCR pour la plupart), structurer en JSON, indexer, servir dans l'app. C'est du scraping classique, pas du OCR.
Approfondir
Quels sont les numéros d'urgence pour la santé ?
Comment trouver l'ambassade de son pays au Bénin ?
Où vérifier la légalité d'un document administratif ?
Copier
Réessayer


