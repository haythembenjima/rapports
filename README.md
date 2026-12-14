# Rapport d'Inspection — Gestion

[![Télécharger pour Windows](https://img.shields.io/badge/Télécharger-Windows%20(.exe)-1d4ed8?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/haythembenjima/rapports/releases/latest/download/Rapport-Inspection-Setup.exe)
[![Télécharger pour Android](https://img.shields.io/badge/Télécharger-Android%20(.apk)-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/haythembenjima/rapports/releases/download/android-v1.32.1/Rapport-Inspection.apk)

> **⬇️ Windows :** [**Installateur (.exe)**](https://github.com/haythembenjima/rapports/releases/latest/download/Rapport-Inspection-Setup.exe) — lien toujours à jour (dernière version).
> **📱 Android :** [**Application (.apk)**](https://github.com/haythembenjima/rapports/releases/download/android-v1.32.1/Rapport-Inspection.apk) — installez puis autorisez les « sources inconnues ».
> &nbsp;·&nbsp; [Toutes les versions](https://github.com/haythembenjima/rapports/releases)

Application de rédaction des rapports d'évaluation d'inspection pédagogique
(discipline **Gestion**, modèle officiel du Ministère de l'Éducation tunisien).

![Aperçu de l'application](./docs/screenshot.png)

L'application est un **fichier unique** : [`index.html`](./index.html).
Elle fonctionne de trois façons :

| Usage | Comment |
|-------|---------|
| **Navigateur** | Ouvrir `index.html` (ou l'héberger sur un site statique). |
| **Application de bureau Windows (.exe)** | Voir ci-dessous. |
| **Hors ligne** | Les données sont stockées localement si Firebase est indisponible. |

## Fonctionnalités

- Grille d'évaluation officielle (6 compétences, 20 indicateurs, échelle 0–5).
- **Note /20 calculée automatiquement** selon l'échelle, **modifiable à la main**.
- Observations par compétence générées dans le jargon d'inspection.
- **Synthèse** automatique (règles) ou assistée par IA (Gemini), accordée au genre.
- Reformulation IA de la description de la séance.
- **Export PDF** et **export Word (.docx)**.
- **Historique** des rapports (Firebase ou local), recherche, statistiques, export CSV.
- **Export par lot** : un bouton « Tout » génère un **seul fichier Word** regroupant tous les rapports affichés (un par page).
- **Import** d'un rapport au format `.json` (pour le retrouver dans l'historique).
- **Banque de phrases éditable** : le langage des *observations* et des *recommandations* est exportable/importable en JSON ; plusieurs variantes par niveau (0–5) sont tirées au hasard pour éviter les répétitions (onglet Historique → *Banque de phrases*).
- **Notes manuscrites → rapport** : **Prendre une photo** (mobile), **charger des images** ou **charger un PDF** (notes scannées — chaque page est convertie en image) des prises de notes de la visite.
  - **En ligne** : l'IA multimodale (Gemini) lit les images et pré-remplit description, observations par compétence, **note /20 proposée** et synthèse.
  - **Hors ligne** : reconnaissance du texte sur l'appareil (OCR), puis génération **à partir de la banque de jargon** (observations, **note /20 estimée**, synthèse) — fonctionne aussi sur du texte saisi/corrigé à la main. Dans l'**installateur Windows**, le moteur OCR (Tesseract + données françaises) est **embarqué** → reconnaissance **100 % hors-ligne** dès l'installation. *(En version navigateur, l'OCR se télécharge une fois depuis le CDN puis est mis en cache.)*
- **Dictée vocale → rapport complet** : décrivez la visite **à l'oral, en arabe ou en français**
  (bouton **« Dicter »**). L'IA Gemini transcrit, **rédige le rapport complet** (description,
  observations par compétence, **note /20**, synthèse) **et remplit les champs** (enseignant, classe,
  effectif, leçon, date, nature…) à partir de ce qui est dit, puis **demande les informations
  manquantes** dans une petite fenêtre. On peut aussi **écrire/coller** la description au lieu de la
  dicter. *(Requiert Internet + clé API Gemini ; micro autorisé.)*
  - **Si « Micro refusé ou indisponible »** : l'application indique désormais la cause précise et
    la marche à suivre. Pour réautoriser le micro — **navigateur** : cadenas 🔒 à gauche de
    l'adresse → *Microphone : Autoriser* → recharger ; **Windows** : *Paramètres → Confidentialité
    et sécurité → Microphone* → activer l'accès des applications ; **Android** : *Paramètres →
    Applications → Rapport Inspection → Autorisations → Microphone → Autoriser*. Le micro exige une
    connexion **https://** (ou l'application installée). À défaut, **écrivez/collez** la description
    puis « Rédiger le rapport (IA) » — le résultat est identique.
- **Mode administrateur** (bouton **Admin**) : protégé par un mot de passe (par défaut `admin2026`,
  modifiable). **Mot de passe oublié** : à l'invite Admin, choisissez « réinitialiser » — l'opération
  est vérifiée par votre **compte e-mail** (bouton Compte). Si vous avez aussi oublié ce mot de passe
  de compte, « Mot de passe oublié ? » dans la fenêtre Compte vous envoie un **e-mail de
  réinitialisation** (Firebase) ; une fois connecté, vous définissez un nouveau mot de passe admin.

## Base des enseignants — fiche en ligne ([`enseignants.html`](./enseignants.html))

Site compagnon pour constituer une **base de données des enseignants** de la discipline :
chaque enseignant ouvre le lien et remplit sa fiche — état civil (nom, naissance, téléphone,
e-mail), conjoint et sa profession, établissement principal (lycée ou collège technique) **et un
deuxième établissement optionnel** (complément d'horaire), commissariat régional d'éducation,
date de recrutement, dernière note avec l'inspecteur et sa date,
le **nombre d'heures par établissement** (avec total),
**emploi du temps** du lundi au samedi (8 h → 18 h, séances de 2 h — avec salle et précision :
quinzaine semaine A/B, groupes G1/G2, séances d'une heure, créneau partagé entre deux classes,
ou **« 2ème étab. »** qui colore la case en ambre pour distinguer les séances du 2ᵉ établissement),
et en bas la **liste des classes enseignées, déduite automatiquement de l'emploi du temps**,
avec le nombre d'élèves par classe (niveaux : 2ème ES, 3ème EG, 4ème EG, 8ème et 9ème).

- **E-mail obligatoire** : à l'enregistrement, l'enseignant reçoit un **code personnel**
  (6 caractères) ; un bouton « **Recevoir le code par e-mail** » ouvre la messagerie avec le code
  pré-rempli, pour le conserver et retrouver/mettre à jour la fiche depuis n'importe quel appareil
  (bouton « J'ai déjà une fiche »).
- **Saisie des dates en jj/mm/aaaa partout** : les dates lointaines (naissance, recrutement,
  dernière visite) se tapent en chiffres avec passage automatique jour → mois → année (les « / »
  s'insèrent seuls, sans calendrier) ; les dates proches (visite, dates en bas du rapport) ont
  aussi un **bouton calendrier**.
- Hors ligne, la fiche est gardée sur l'appareil puis **envoyée automatiquement** à la reconnexion ;
  un brouillon est sauvegardé en continu pendant la saisie.
- **Espace inspecteur** : connexion avec un **compte e-mail / mot de passe** (le même que dans
  l'application « Rapport d'Inspection » ; bouton **Compte** pour le créer). Chaque inspecteur
  reçoit un **code personnel** et un **lien à partager** (`enseignants.html?i=CODE`) : les fiches
  remplies via son lien arrivent directement dans **sa** base, et chaque inspecteur ne voit que
  les siennes. Liste en temps réel, recherche, tri, **filtres avancés** (CRE, niveau enseigné,
  plage de notes, dernière note avant une date — enseignants jamais notés inclus —, et jour/créneau
  de l'emploi du temps : « qui enseigne le mardi de 14 h à 16 h ? » avec la classe et la salle
  affichées), statistiques (total d'élèves, élèves par niveau, moyenne des dernières notes),
  consultation / correction / **impression** d'une fiche, suppression, **export CSV** (de la liste
  filtrée). Les fiches reçues **sans code** (ancien lien) peuvent être **importées** dans sa base
  en un clic. Le champ « Code inspecteur » de la fiche est **en lecture seule** : il ne se remplit
  que par le lien partagé.
- Les fiches sont stockées dans le **même projet Firebase** que l'application, dans la zone
  publique partagée : `artifacts/default-app-id/public/data/enseignants`.

- **Suivi des visites** (privé) : statut à visiter / programmée / faite, dates et remarques
  personnelles de l'inspecteur sur chaque fiche ; **vue Planning** hebdomadaire des enseignants
  visitables créneau par créneau ; alerte « **nouvelles fiches** » depuis la dernière connexion.
- **Tournée GPS** (bouton **« Tournée GPS »**, espace inspecteur — barre d'outils, en haut) :
  prépare la tournée du jour. **« Me localiser »** récupère votre position (le téléphone/navigateur
  demande l'autorisation GPS) ; les lycées sont alors **triés par distance** et chacun affiche un
  bouton d'**itinéraire** qui ouvre **Google Maps**. **« Localiser les lycées »** place
  automatiquement les établissements par leur nom (corrigeable : sur place, bouton **« ici »** pour
  enregistrer la vraie position). La liste privilégie les **visites d'aujourd'hui** selon l'emploi
  du temps (enseignant « maintenant » mis en avant). Depuis la vue *Établissements*, une petite
  icône d'itinéraire 🧭 mène aussi directement vers un lycée. *(Le GPS est côté **enseignants.html**,
  réservé à l'inspecteur connecté en mode admin ; il n'y a pas d'icône GPS dans l'application de
  rédaction du rapport.)*
- **Corbeille** (suppression réversible) et **Sauvegarde / Restauration** de toute la base en JSON.
- **Site installable** (PWA) : sur téléphone, menu du navigateur → « Ajouter à l'écran d'accueil » ;
  sur PC, icône d'installation dans la barre d'adresse. L'icône « Enseignants » s'ouvre alors
  comme une application.
- **Pont avec l'application Rapport d'Inspection** : en consultant une fiche, le bouton
  **« Préparer un rapport »** ouvre `index.html` (l'application) pré-remplie avec l'identité de
  l'enseignant — nom, grade, établissement, date de recrutement, commissariat, dernière visite,
  année scolaire, et ses classes proposées en autocomplétion. Seule l'identité est copiée :
  la grille d'évaluation, la description et la synthèse restent vierges (c'est un nouveau rapport),
  et un rapport en cours n'est pas écrasé tant que rien n'a été saisi.
- **Mise à jour automatique de la fiche après un rapport** : quand un rapport « préparé » depuis
  une fiche est enregistré, la fiche correspondante est mise à jour — **date de la dernière visite,
  note /20 et nom de l'inspecteur** — et la note est **ajoutée à l'historique** de l'enseignant.
- **Création automatique de la fiche si l'enseignant n'en a pas** : si vous rédigez un rapport pour
  un enseignant **absent de la base** (rapport non « préparé » depuis une fiche), l'enregistrement
  **crée désormais sa fiche** dans **votre** base en y recopiant **tout ce que le rapport contient** :
  **nom, grade, établissement** (et son **type** Lycée / Collège technique déduit du nom),
  **commissariat (CRE), date de recrutement, année scolaire**, la **classe inspectée avec son
  effectif** (d'où se déduisent le **niveau** et les statistiques « élèves par niveau »), et la
  **1re visite** (note /20, date, inspecteur, historique). L'app **recherche d'abord un même nom**
  (insensible aux accents/majuscules) pour **éviter les doublons** : si la fiche existe déjà, elle
  est simplement mise à jour **sans écraser** ses données (emploi du temps, autres classes…).
  *(Nécessite d'être connecté avec **votre compte** — bouton **Compte** —, le même que dans la base ;
  en mode local/anonyme, l'app vous invite à vous connecter.)* La fiche créée apparaît comme
  **« à compléter »** : l'enseignant (ou vous) y ajoutez l'emploi du temps, le téléphone, l'e-mail,
  l'état civil… côté « Base des enseignants ». *(Le rapport ne contient pas la date de naissance,
  le téléphone ni l'e-mail : ces champs restent à compléter.)*
- **Évolution des notes** : chaque fiche conserve l'**historique des visites** (date, note,
  inspecteur) ; la fiche affiche la **progression** (ex. `12 → 14 → 15`) et la liste de l'espace
  inspecteur indique le nombre de visites.
- **QR code du lien** : dans l'espace inspecteur, un bouton **« QR code »** affiche/télécharge/imprime
  le QR de votre lien personnel — pratique pour le diffuser en réunion (les enseignants le scannent).
- **Import CSV** (espace inspecteur → *Importer (CSV)*) : crée des fiches **en lot** depuis un fichier
  CSV (colonnes : Nom obligatoire, Établissement, Téléphone, E-mail, CRE, Grade, Matricule). Un
  **modèle** est téléchargeable. Pratique pour préremplir le « roster » en début d'année ; chaque
  fiche reçoit un code (récupérable via *Export CSV*).
- **Tableau de bord par établissement** (vue *Établissements*) : nombre d'enseignants, total d'élèves,
  heures déclarées, visites faites et **reste à visiter** par établissement ; un clic filtre la liste
  sur l'établissement.
- **Avis de réouverture par e-mail** : à l'ouverture des fiches (par fiche ou en lot, case à cocher),
  chaque enseignant peut être **prévenu par e-mail** (code + date limite + lien) via EmailJS.
- **Déduplication** (bouton *Doublons*) : repère les fiches de même nom et les **fusionne** (la fiche
  la plus complète est conservée, l'historique des notes est réuni, les autres vont à la corbeille).
- **Export groupé des fiches** (bouton *Fiches PDF/Word*) : génère **toutes les fiches affichées**
  (liste filtrée), une par page — en **PDF** (via l'aperçu d'impression → « Enregistrer en PDF ») ou
  en **Word (.doc)** modifiable, au format officiel de la fiche.
- **Archivage par année scolaire** (bouton *Archives*) : fige une **copie** de la base pour une année
  donnée (la base reste modifiable pour l'année suivante). Les archives sont **exclues des vues
  courantes** et **consultables/exportables** (PDF ou Word) ou supprimables par année. Idéal pour
  garder une trace figée à chaque fin d'année.
- **Envoi automatique du code par e-mail (EmailJS, optionnel)** : espace inspecteur →
  *Réglages e-mail*. Créez un compte gratuit sur [emailjs.com](https://www.emailjs.com), un *service*
  (connectez votre Gmail) et un *template* contenant les variables `{{to_email}}`, `{{code}}` et
  `{{message}}`, puis collez **Service ID / Template ID / Public Key**. Le code part alors
  **automatiquement** par e-mail dès qu'un enseignant enregistre sa fiche. Sans configuration, le
  bouton « Recevoir le code par e-mail » reste disponible. *(Astuce : dans EmailJS, restreignez
  l'usage au domaine `haythembenjima.github.io` pour protéger votre quota.)*
- **Verrouillage / ouverture par l'inspecteur** : l'inspecteur décide quand la fiche n'est plus
  consultable par l'enseignant (par code), et quand elle se rouvre — typiquement **en début
  d'année scolaire, pour une durée déterminée** (« Ouvrir jusqu'au … »). Au-delà de cette date,
  la fiche se reverrouille automatiquement. Contrôle **par fiche** (panneau « Accès de l'enseignant »)
  ou **groupé** pour toutes ses fiches (bouton « Accès enseignants »). L'inspecteur garde toujours
  l'accès complet ; un cadenas dans la liste indique l'état de chaque fiche.

> **Dans les applications installées (Windows `.exe` / Android `.apk`)** : la base des enseignants
> est **embarquée**. Un bouton « **Base des enseignants** » apparaît dans la barre de l'application
> (et un lien « Rapports d'inspection » pour revenir), et « **Préparer un rapport** » ouvre le
> rapport pré-rempli **directement dans l'application**, sans passer par le navigateur. Disponible
> à partir des versions **Windows v1.17.0** et **Android v1.7.18**.

### Mise en ligne (GitHub Pages)

1. Sur GitHub : **Settings → Pages → Source : « Deploy from a branch » → branche `main`, dossier `/ (root)`**.
2. Après une à deux minutes, le lien à partager aux enseignants est :
   **`https://haythembenjima.github.io/rapports/enseignants.html`**

### Règles de sécurité Firestore requises

Dans la console Firebase (**Firestore Database → Règles** — lien direct :
[console.firebase.google.com/project/inspection-gestion/firestore/rules](https://console.firebase.google.com/project/inspection-gestion/firestore/rules)),
remplacez les règles par le modèle ci-dessous puis cliquez sur **Publier**. La zone publique doit
être ouverte aux utilisateurs connectés (la page connecte chaque visiteur de façon anonyme,
comme l'application principale) — sans cela, l'enregistrement des fiches affiche
« Accès refusé par le serveur » et la liste de l'espace inspecteur reste vide :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Rapports d'inspection : privés, chacun ne voit que les siens
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    // Zone partagée : fiches enseignants + configuration
    match /artifacts/{appId}/public/data/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Règles durcies (recommandées — protègent le suivi privé)

La version simple ci-dessus suffit pour démarrer. Celle ci-dessous ajoute, **côté serveur** :
le **suivi des visites (remarques privées)** n'est lisible et modifiable que par le compte de
l'inspecteur qui l'a créé, et le **profil inspecteur** (code personnel) n'est modifiable que par
son propre compte. Les fiches et la corbeille restent accessibles à tout utilisateur connecté —
nécessaire au fonctionnement côté enseignants (retrouver sa fiche par code entre appareils).

Le texte exact à coller est dans le fichier [`firestore.rules`](./firestore.rules) — une règle
par ligne pour éviter les coupures au copier-coller ; ouvrez-le en mode « Raw » pour le copier :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /artifacts/{appId}/public/data/enseignants/{fiche} {
      allow read, write: if request.auth != null;
    }
    match /artifacts/{appId}/public/data/enseignants_corbeille/{fiche} {
      allow read, write: if request.auth != null;
    }
    match /artifacts/{appId}/public/data/enseignants_config/{docId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && docId == 'insp_' + request.auth.uid;
    }
    match /artifacts/{appId}/public/data/enseignants_suivi/{ficheId} {
      allow read, delete: if request.auth != null && resource.data.ownerUid == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.ownerUid == request.auth.uid;
      allow update: if request.auth != null && request.resource.data.ownerUid == request.auth.uid && (resource.data.ownerUid == request.auth.uid || !('ownerUid' in resource.data));
    }
  }
}
```

## Construire l'application Windows (.exe)

### Option A — Automatique (GitHub Actions, recommandé)

À chaque push sur `main`, le workflow [`build-windows.yml`](./.github/workflows/build-windows.yml)
construit l'installateur sur une machine Windows et le publie comme **artifact**
téléchargeable depuis l'onglet **Actions** du dépôt. On peut aussi le lancer
manuellement (*Run workflow*).

### Option B — En local sur Windows

Prérequis : [Node.js](https://nodejs.org) installé.

```bash
npm install
npm run dist          # crée dist/Rapport-Inspection-Setup.exe (installateur)
# ou
npm run dist:portable # crée une version portable (.exe sans installation)
npm start             # lance l'app en mode développement
```

L'installateur généré (`dist/*.exe`) s'installe comme un logiciel Windows classique
(raccourci bureau + menu Démarrer).

> Remarque : certaines fonctions (synchronisation Firebase, IA Gemini, polices/CDN)
> nécessitent une connexion Internet. La saisie, le calcul de la note, l'export
> PDF/Word et l'historique local fonctionnent hors ligne.
