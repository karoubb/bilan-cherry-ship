# Référentiel documentaire — examen clinique musculosquelettique et sport

**Version 0.1, 22 décembre 2026 — inventaire préparatoire, non activé dans l'application.**

Objectif : préparer des bilans rapides par région et par hypothèse clinique, en réutilisant le système de groupes et items de KinéKlic. Les six cahiers Kinesport fournis ont servi à identifier les noms des tests et les pages à consulter. Il ne s'agit ni d'une reproduction de la méthode Quick Skan® ni d'un produit affilié à Kinesport.

## Contenu
- [Sources](sources.json) : six références bibliographiques internes et localisation en pages PDF (1 = première page du fichier, non pagination imprimée).
- [Tests](tests.json) : 102 entrées, triées par identifiant et indépendantes de l'ordre pédagogique. Épaule 33, coude 19, poignet 4, cheville/pied 18, genou 15, hanche 13. Le coude inclut les examens supplémentaires de la synthèse, l'épaule les ajouts après le sommaire et la palpation AC.
- [Suivi fonctionnel et PROM](suivi.json) : 28 outils repérés dans les chapitres complémentaires, sans reproduire les questionnaires ou règles de calcul.
- [Bilans candidats](bilans.json) : 24 associations hypothèse/tests/scores existants, propositions éditoriales à confirmer et à adapter au contexte.
- [Intégration](INTEGRATION.md) : spécification de la saisie, génération des groupes, politique de validation.

## Limites et droits
Les PDF, leurs photographies, leurs textes, leurs tableaux de performances diagnostiques et toute donnée personnelle sont exclus du dépôt public. Quick Skan® est le nom d'une méthode tierce ; l'utiliser seulement pour identifier la source. Les intitulés de tests et observations cliniques génériques sont des métadonnées d'indexation, pas des fiches pédagogiques reproduites. Les sources restent chez les personnes autorisées à y accéder. Les données bibliographiques originales devront être recherchées et vérifiées indépendamment avant de publier des descriptions, images, règles de calcul ou chiffres de sensibilité/spécificité ; contrôler aussi les licences des PROMs.

Les sections régionales principales ont été indexées, y compris les fiches supplémentaires, mais les centaines de pages de chapitres de réhabilitation n'ont pas été dépouillées test par test : suivi.json est un repérage initial, pas un inventaire exhaustif de tous les tests fonctionnels, protocoles de retour au sport ou références des six ouvrages. Les noms des tests ne constituent pas une recommandation de les exécuter. Aucun diagnostic ne doit découler mécaniquement de tests positifs ou négatifs. Les bilans candidats ne sont pas des batteries validées. Aucun fichier de l'application ni aucune donnée patient ne sont modifiés.

## Flux de validation
1. Identifier les doublons dans les modèles existants et la variante exacte du test.
2. Rechercher une source primaire ou une synthèse fiable et les conditions de réutilisation.
3. Rédiger un protocole indépendant, documenter population, contre-indications, critères et mesures ; faire relire par un kinésithérapeute.
4. Valider les calculs (données manquantes, unités, latéralité, seuils et version).
5. Générer les groupes KinéKlic seulement après validation, puis intégrer au catalogue et tester en navigateur.

## Bibliothèque de tests unitaires (v1)
Voir [bibliotheque/README.md](bibliotheque/README.md) : formulaires de saisie, calculs, normes, interprétations sourcées, registre des scores et templates. Cette couche est préparatoire et désactivée.
