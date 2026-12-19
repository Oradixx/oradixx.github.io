---
name: Marée
description: Portfolio interactif de Clément Vurpillot dans showcase/
colors:
  deep: "#08232d"
  sea: "#80eed5"
  foam: "#fff4d9"
  orange: "#ff814f"
  mist: "#b7d1cc"
  line: "#34515a"
typography:
  display:
    fontFamily: "Bricolage Grotesque"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope"
    fontWeight: 500
    lineHeight: 1.6
    fontSize: "1rem"
rounded:
  device: "14px"
  action: "30px"
components:
  button-primary:
    backgroundColor: "{colors.sea}"
    textColor: "{colors.deep}"
    rounded: "{rounded.action}"
---
# Marée

## Overview

Cette direction s’applique uniquement à [Marée](showcase/). Les cinq autres versions conservent leurs identités. L’ouverture associe le nom et la recherche de stage à une estampe marine animée. Chaque mesure horaire de France Grid Forecast influe sur la hauteur de la vague. Le tracé sous la scène montre la série réelle.

## Colors

Le bleu pétrole porte le texte ivoire et les traits turquoise. L’orange signale la mesure courante, le soleil et l’appareil sélectionné. Les paragraphes secondaires sont vert brume. Le fond turquoise du contact inverse le contraste.

## Typography

Bricolage Grotesque compose le nom et les titres. Manrope sert au texte et aux commandes. IBM Plex Mono distingue dates, unités, rangs et technologies.

## Layout

La largeur de lecture est limitée à 1 400 px. À 760 px et en dessous, la vague passe sous la présentation, la galerie place la fiche sous le catalogue et les appareils précèdent les explications.

## Elevation & Depth

Les courbes et les hachures superposées donnent du volume à la vague. Les changements de fond séparent les sections sans ombre portée.

## Shapes

Les appareils ont des angles de 14 px. Les actions principales ont des extrémités rondes. Les listes sont séparées par des filets.

## Components

Le ruban de styles s’insère après la lecture horaire. Les boutons de filtre et les nœuds du schéma indiquent leur sélection par `aria-pressed`. Les dessins de la galerie sont décoratifs. La simulation progresse sur commande.

## Do's and Don'ts

Préserver le cadrage autour du nom, les liens du CV et les mesures lisibles même en pause. Suspendre la vague hors écran et démarrer en pause lorsque la réduction des animations est demandée. Garder les données et le catalogue dans leurs sources communes.
