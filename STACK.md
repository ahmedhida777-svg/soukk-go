# SOUKK GO — Choix techniques (SG-01)

> Document de décision technique du Sprint 1 (28 décembre – 4 janvier).
> Objectif : expliquer, pour l'équipe et pour l'enseignant, pourquoi chaque outil a été choisi.

## Principe général

Nous avons choisi les outils selon deux critères : le cahier des charges du projet,
et ce que l'équipe a étudié à l'école. Aucun outil n'a été choisi uniquement parce qu'il est populaire.

## Stack retenue

| Couche | Outil | Pourquoi |
|---|---|---|
| Gestion de projet | Jira (Scrum) | Le projet est découpé en sprints et en tickets. Chaque membre sait ce qu'il doit faire, avec quelle priorité, et l'avancement du sprint est visible dans le Tableau. |
| Versionnement | Git + GitHub | Quatre personnes travaillent sur le même code. Chacun travaille dans sa branche, la fusion se fait par Pull Request, et on peut revenir à une version précédente en cas d'erreur. |
| Maquettes | Figma | Les pages (accueil, catalogue, fiche produit, panier, checkout) sont dessinées avant le code, pour que toute l'équipe construise la même interface. |
| Front-end | React + Vite | Le site est très interactif : recherche instantanée, panier calculé en temps réel, vente au poids (250 g / 500 g / 1 kg). React met à jour seulement la partie modifiée de la page, sans rechargement complet. Vite rend le développement rapide. |
| Style | Tailwind CSS | Design homogène sur toutes les pages, mobile-first, avec les couleurs officielles : vert forêt `#174B35`, vert clair `#A8D957`, crème chaud `#FFF9ED`. |
| Back-end | Laravel (PHP) + Sanctum | PHP/Laravel est la technologie étudiée à l'école, donc toute l'équipe peut le comprendre et le maintenir. Laravel apporte une structure MVC claire, la sécurité (protection contre les injections SQL et CSRF) et les migrations. Sanctum fournit l'authentification par tokens pour les cinq rôles du cahier des charges : visiteur, client, préparateur, livreur, administrateur. |
| Base de données | MySQL | Les données sont relationnelles par nature : un produit appartient à une catégorie, une commande contient des produits, un client passe des commandes. MySQL garantit l'intégrité de ces relations, notamment pour le stock. |

## Architecture

```
Navigateur (React + Vite + Tailwind)
        │  appels HTTP / JSON
        ▼
API REST Laravel + Sanctum  ──►  MySQL
```

Le front-end et le back-end sont séparés : le front affiche, l'API décide et protège les données.

## Règles de travail de l'équipe

- Branches : `main` (stable), `dev` (intégration), `feature/SG-xx-description` pour chaque ticket.
- Pas de push direct sur `main` : chaque ticket passe par une Pull Request relue par un autre membre.
- Un seul ticket « En cours » par personne à la fois dans Jira.
- Si un membre est bloqué plus de 2 heures, il le signale au groupe au lieu d'attendre.

## Definition of Done

Un ticket est « Terminé » seulement si :

1. le code fonctionne et a été testé,
2. il est poussé sur GitHub dans sa branche et fusionné via Pull Request,
3. un autre membre l'a relu,
4. le ticket est déplacé dans « Terminé » dans Jira.

## Questions fréquentes

**Pourquoi pas du PHP sans Laravel ?**
Laravel fournit la structure, la sécurité et les migrations. En PHP brut, nous devrions réinventer tout cela, avec plus de risques d'erreurs.

**Pourquoi React et pas des pages classiques ?**
Parce que le panier, la recherche et la vente au poids demandent une interaction immédiate, sans recharger la page à chaque action.

**Pourquoi Jira et pas seulement WhatsApp ?**
WhatsApp sert à communiquer, Jira sert à suivre le travail : responsable, priorité, avancement du sprint. À la soutenance, l'historique complet du projet est visible dans Jira.
