# Portfolio de Clément Vurpillot

GitHub Pages sert la racine de `main` avec `.nojekyll`. Le site actuel est statique, sans dépendance d’exécution externe. Conserver le CV sous `Clement_Vurpillot_CV.pdf`.

## Page actuelle

- Modifier les deux langues dans `index.html` et dans `assets/projects.js`. Vérifier les chiffres, les dates et les liens dans les sources publiques ou le CV. Ne pas référencer de dépôt privé.
- Les textes HTML alternent via les attributs `lang` des spans et de la racine. Le module `assets/site.js` traduit les éléments dynamiques et enregistre le choix sous `portfolio-language`.
- En ajoutant un projet, vérifier les compteurs dans les deux langues, la catégorie, les technologies et le lien GitHub. Les filtres se combinent.
- Garder le schéma lisible sur téléphone, les interactions accessibles au clavier, les libellés de formulaire et la prise en charge de `prefers-reduced-motion`.
- Préserver les licences des polices de `assets/fonts/`.

## Marée et sélecteur commun

- Dans `showcase/index.html`, les textes français ont leur traduction dans `data-en`. Les contenus dynamiques de la galerie et du schéma sont dans `showcase/assets/maree.js`. Réutiliser `assets/projects.js`, la clé `portfolio-language` et le bloc `#fgfData` de la page principale. La vague de `showcase/assets/sea.js` dépend des mesures réelles de la série `a` et s’arrête hors écran. Conserver la commande de pause et le mode de mouvement réduit.
- Le composant `<style-strip current="…">` utilise le Shadow DOM. Charger `assets/style-strip.css` dans le head. Placer le composant au début du body puis charger immédiatement le script classique `assets/style-strip.js` pour restaurer le ruban avant le premier affichage. Reconstruire les deux versions React après modification de la feuille commune intégrée par Vite. Ses six identifiants sont `editorial`, `maree`, `react`, `interactive`, `simple` et `night`. Conserver cette inclusion dans les deux points d’entrée HTML de Vite, hors de `#root`. Le script partagé est servi directement par GitHub Pages.
- Pour chaque version, vérifier les six destinations, le style actif, la molette, le tactile, les flèches gauche et droite et le bouton de repli. Sur Marée, tester chaque scénario, le changement de langue, les filtres et la lecture horaire à plusieurs largeurs.

## Archives et compatibilité

- Le pied de page relie `archive/simple.html`, `interactive.html`, `react/` et `react-night/`. Conserver ces instantanés indépendants du contenu courant.
- Les applications React et la page interactive récupèrent `index.html` puis lisent son script JSON `#fgfData`. Préserver cet identifiant et les séries horaires historiques. La page simple conserve sa propre copie autonome. La figure d’accueil utilise les séries `a` et `m` en dixièmes de GW.
- Les archives pointent vers `/?v=simple`. Maintenir la redirection explicite vers `archive/simple.html`. La clé historique `version` ne doit pas détourner une visite de la nouvelle page.
- Ne pas déplacer les répertoires React et ne pas éditer les builds à la main. Si une modification de `react-src/` est demandée, exécuter `cd react-src && npm ci && npm run build` et versionner le build avec ses sources. Le workflow `.github/workflows/react-build.yml` contrôle leur synchronisation. Pour React Night, consulter `react-night-src/README.md`.

## Vérifications

```sh
node --check assets/projects.js
node --check assets/site.js
node --check assets/style-strip.js
node --check showcase/assets/maree.js
node --check showcase/assets/sea.js
python3 -m http.server 8000 --bind 127.0.0.1
```

Dans un autre terminal, depuis la racine du dépôt, avec Bash ou Zsh, vérifier les réponses HTTP.

```sh
for resource in index.html showcase/ showcase/assets/* archive/simple.html interactive.html react/ react-night/ Clement_Vurpillot_CV.pdf assets/*.* assets/fonts/* react/assets/* react-night/assets/*; do
  curl -fsS -o /dev/null -w "%{http_code} $resource\\n" "http://127.0.0.1:8000/$resource" || exit 1
done
```

Tester les deux langues sur mobile et ordinateur, le changement de série, les filtres et leur réinitialisation, le menu au clavier, les ancres et la redirection historique.
