# SOUKK GO

Plateforme de courses en ligne et de livraison à Marrakech — projet École Racine.

## Stack

React + Vite + Tailwind (front-end) · Laravel + Sanctum (API REST) · MySQL.
Voir [STACK.md](STACK.md) pour la justification des choix (SG-01).

## Structure du dépôt

```
frontend/   Interface React (pages, composants)
backend/    API Laravel
docs/       Documentation de l'équipe
```

## Sprint 1 (28 décembre – 4 janvier)

Objectif : poser les fondations du projet et afficher le catalogue.

| Membre | Tickets |
|---|---|
| Ahmed | SG-01 stack · SG-03 Jira/DoD · SG-09 page d'accueil |
| Nabil | SG-06 modélisation BDD · SG-08 API catégories/produits |
| Khalid | SG-02 Git/GitHub · SG-04 front + design system · SG-10 page catalogue |
| Ali | SG-05 API + base de données · SG-07 maquettes Figma · SG-11 données démo |

## Règles Git de l'équipe

- Une branche par ticket : `feature/SG-xx-description`
- Pas de push direct sur `main` : fusion par Pull Request relue par un autre membre
- Un seul ticket « En cours » par personne dans Jira
- Voir [docs/DEFINITION-OF-DONE.md](docs/DEFINITION-OF-DONE.md)
