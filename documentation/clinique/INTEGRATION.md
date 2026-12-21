# Spécification d'intégration au catalogue KinéKlic

## Modèle documentaire
Identifiant stable `region.slug` ; nom français/alias ; famille (triage, provocation, stabilité, mobilité, force, neurodynamique, modulation, fonction, intégrité, palpation) ; source et pages ; observation à documenter ; protocole, critère de positivité, preuves, notes et statut. Les champs inconnus restent null/vides. Éviter de confondre résultat du test, hypothèse clinique et diagnostic.

Le champ `statut` est initialement `a_valider`. Pour une fiche validée ajouter: version du protocole, référence primaire DOI/URL, population, position, matériel, précautions/contre-indications, observation attendue, critères, limites, date et responsable de relecture. Pour les statistiques, préciser étude, population, référence diagnostique, IC et définition du test. Ne pas inventer les données absentes.

## Modèle de saisie proposé
Résultat par côté : non réalisé (absence de réponse), non applicable, non interprétable, négatif, positif, ou résultat descriptif. Ne pas présélectionner négatif. Conserver la date, la variante, les observations et la raison de non réalisation. Ne pas forcer un résultat binaire pour une mesure, un test de modulation ou un examen de force. Pour les mesures, documenter unités et méthode, puis enregistrer des valeurs numériques séparées : degrés, N ou kgf selon matériel, cm, secondes, répétitions, douleur 0–10 selon l'échelle. Pour les tests de modulation, enregistrer symptômes avant/après plutôt qu'un diagnostic. Les tests de triage doivent rester des éléments d'orientation ; une suspicion de fracture ou autre situation grave nécessite une évaluation adaptée, même si un test est négatif.

## Format d'import
Le dépôt actuel attend des objets `{"groupe":{"parent_titre": "...", "titre":"...", "items":[...]}}` dans `modeles-a-importer/` (voir `COUREUR__tests_et_scores_coureur.json`). Un item a notamment `libelle`, `type_code`, `tags`, `bilateral`, `masque_express` et, pour un choix, `options` contenant `libelle`. L'absence de réponse reste distincte d'un résultat négatif. Pour éviter la fusion involontaire par libellé, préfixer avec la région et préciser le test/variante.

Exemple de structure de brouillon (pas une fiche validée) :
```json
{"groupe":{"parent_titre":"Examen clinique — genou","titre":"Stabilité","items":[{"libelle":"Genou — Lachman : observation","type_code":"choix","tags":"clinique,genou,genou.lachman","bilateral":1,"masque_express":0,"options":[{"libelle":"Positif"},{"libelle":"Négatif"},{"libelle":"Non interprétable"},{"libelle":"Non applicable"}]},{"libelle":"Genou — Lachman : commentaire","type_code":"texte","tags":"clinique,genou,genou.lachman","bilateral":1,"masque_express":0}]}}
```
Ce format est illustratif. Les protocoles et critères doivent être validés avant d'activer le formulaire ; certains examens nécessitent plusieurs valeurs. Pas de score global « nombre de tests positifs ».

## Architecture de liaison
- `tests.json` définit les tests unitaires; `suivi.json` distingue mesures, règles de triage, tests de performance et PROM.
- `bilans.json` référence les identifiants de tests et les fichiers existants. Rapprocher les libellés de `organisation/organisation.json` après revue (pas de correspondance automatique par chaîne).
- Construire un bilan candidat via socle commun + module régional + tests optionnels + scores adaptés. Distinguer bilan initial, suivi et retour au sport ; le praticien sélectionne le contenu selon l'indication.
- `index.html` CAT_BILANS/CAT_THEMES : ajouter les modules validés dans le catalogue. `js/gildas-data.js` : réutiliser les fonctions de création de modèle à partir de groupes et d'ajout à un bilan existant. Aucun changement de ces fichiers dans cette contribution.
- Préférer les scores existants à une nouvelle copie. Vérifier chaque calcul, notamment traitement des valeurs manquantes et distinction NT/non renseigné. Aucun PROM nouveau n'est calculé ici.

## Contrôles d'acceptation
- Identifiants uniques et références résolues ; sources et pages valides.
- Vérifier les fichiers régionaux et scores sur la branche de destination, et rechercher les doublons d'items avant tout import.
- Aucune activation si protocole/critère/validation manquants.
- Tester bilatéralité, non réalisé, choix, unités, enregistrement/relecture et export; comparer les scores de suivi avec des cas de référence officiels.
- Tester un bilan de chaque région et vérifier que les bilans existants ne sont pas modifiés.
- Ne pas importer les PDF, illustrations ou questionnaires protégés sans autorisation.
