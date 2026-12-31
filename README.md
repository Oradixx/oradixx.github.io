# Clément Vurpillot

[Portfolio en français et en anglais](https://oradixx.github.io/). GitHub Pages sert directement les fichiers de la branche `main`, avec `.nojekyll`. Aucun build ni service distant n’est nécessaire pour la page d’accueil.

## Développement

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir [la page locale](http://127.0.0.1:8000/). Le navigateur charge les modules JavaScript par HTTP.

- [index.html](index.html) contient le profil, la sélection de projets, le schéma de la Software Factory et les coordonnées.
- [assets/projects.js](assets/projects.js) contient les descriptions bilingues, les catégories, les technologies et les liens des 22 projets publics recensés le 31 décembre 2026, dont Chip Advisor.
- [assets/site.js](assets/site.js) gère la langue, le catalogue, la navigation et la visualisation des mesures et prévisions horaires de France Grid Forecast du 11 au 24 octobre 2026. La langue choisie est mémorisée dans le navigateur.
- [assets/site.css](assets/site.css) définit la mise en page. Les polices Manrope et IBM Plex Mono sont servies localement, avec leurs licences dans [assets/fonts](assets/fonts/).

## Marée et les six styles

[Marée](showcase/) propose une seconde lecture du portfolio, en français et en anglais. La vague en Canvas suit les 336 mesures horaires du 11 au 24 octobre 2026. Le bouton de lecture et le curseur permettent de parcourir les données historiques. La galerie reprend [les projets publics](assets/projects.js). Le schéma de la Software Factory présente les appareils et trois scénarios de démonstration, sans connexion aux machines.

[Le ruban de styles](assets/style-strip.js) reste en haut des six versions. Le bouton ↻ passe à la suivante sans déplacer le pointeur. Le ruban conserve sa position et son état replié dans l’onglet. Survoler une vignette pour prévisualiser sa palette ou appuyer sur `T` puis utiliser les flèches ou `[` et `]`. Valider avec Entrée et replier avec Échap ou le bouton Styles. Le composant utilise le Shadow DOM et résout les liens depuis son propre script.

Les deux pages récentes partagent la préférence de langue `portfolio-language`. Marée charge localement Bricolage Grotesque ([licence](showcase/assets/bricolage-license.txt)), Manrope et IBM Plex Mono.

## Archives

Les quatre versions antérieures sont accessibles depuis le ruban et le pied de page de la version éditoriale. Leurs contenus sont historiques.

| Version | Page | Sources |
| --- | --- | --- |
| Simple | [archive/simple.html](archive/simple.html) | HTML autonome |
| Interactive | [interactive.html](interactive.html) | HTML autonome |
| React | [react/](react/) | [react-src/](react-src/) |
| React Night | [react-night/](react-night/) | [react-night-src/](react-night-src/) |

L’ancienne adresse `/?v=simple` ouvre la version simple. Les archives lisent le même jeu de données historique, conservé dans le bloc `#fgfData` de la page principale et dans la copie autonome Simple. Le [CV](Clement_Vurpillot_CV.pdf) reste à la racine.

Les builds React sont déjà versionnés. Voir [CLAUDE.md](CLAUDE.md) pour les vérifications et les contraintes de compatibilité.
