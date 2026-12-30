# Workflow Jira et Definition of Done (SG-03)

## Colonnes du Tableau

`À faire` → `En cours` → `En revue` → `Terminé`

- Un seul ticket **En cours** par personne à la fois.
- Quand on commence un ticket, on le déplace en **En cours** avant d'écrire du code.
- Quand le code est poussé et la Pull Request ouverte, le ticket passe en **En revue**.
- Le ticket passe en **Terminé** seulement après relecture et fusion par un autre membre.

## Definition of Done

Un ticket est terminé quand :

1. Le code est poussé sur une branche `feature/SG-xx-...`, jamais directement sur `main`.
2. La Pull Request est relue et fusionnée par un autre membre de l'équipe.
3. Les critères d'acceptation du ticket Jira sont vérifiés un par un.
4. Le projet démarre sans erreur après la fusion.
5. Aucun secret (`.env`, mot de passe) n'est commité.

## Si on est bloqué

Plus de 2 heures sur le même problème = on le signale au groupe au lieu d'attendre.
