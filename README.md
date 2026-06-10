# Site HsD — Association Multigaming

Site vitrine autonome (HTML/CSS/JS pur, sans dépendances) pour l'association multigaming **HsD**.

## Contenu
- `index.html` — structure de la page
- `styles.css` — thème esport sombre (violet/cyan), responsive
- `script.js` — menu mobile, animations au scroll, compteurs animés

## Lancer le site
Aucune installation requise.

**Option 1 — le plus simple :** double-clique sur `index.html`.

**Option 2 — petit serveur local :**
```bash
npx serve hsd-site
# puis ouvre http://localhost:3000
```

## Sections
Phase de choix (Esport / Fun) · Accueil (hero + stats) · À propos · Nos jeux · Esport · Fun · CTA Discord · Réseaux · Footer.

La phase de choix s'affiche à la première visite de la session : le visiteur choisit
entre l'univers **Esport** (rouge) et **Fun** (blanc) et est amené à la section
correspondante. Le choix est mémorisé en `sessionStorage` (clé `hsdGateSeen`) —
elle réapparaît à la prochaine session de navigation.

## Liens utilisés
- Discord : https://discord.gg/hsd (invitation officielle du serveur)
- X / Twitter : https://x.com/Team_HsD
- Facebook : https://www.facebook.com/AssociationHsD/?locale=fr_FR

## Compteur de membres en temps réel
Le nombre de membres et le nombre de joueurs en ligne sont récupérés automatiquement
depuis l'API publique Discord (`/api/v9/invites/hsd?with_counts=true`) et rafraîchis
toutes les 60 secondes. Si l'API est injoignable, la valeur par défaut (4950) s'affiche.
Le code de l'invitation se change dans `script.js` (constante `INVITE_CODE`).

## Personnaliser
- **Liens** : recherche les URL ci-dessus dans `index.html` et remplace-les (ex. mets ton lien d'invitation Discord direct `https://discord.gg/xxxx` si tu en as un).
- **Chiffres des stats** : attribut `data-count` dans `index.html` (section `.hero__stats`).
- **Jeux** : balises `<article class="game">` dans la section `#jeux`.
- **Couleurs** : variables `--violet`, `--cyan`, `--discord` en haut de `styles.css`.

## Héberger gratuitement
Glisse le dossier `hsd-site` sur **Netlify Drop** (app.netlify.com/drop) ou **GitHub Pages** / **Cloudflare Pages**. C'est un site statique, ça marche partout.
