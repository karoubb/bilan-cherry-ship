# Bibliothèque de tests unitaires — contrat v1 (brouillon)

La bibliothèque ajoute un formulaire structuré pour chacun des 130 identifiants du référentiel préparatoire (102 examens et 28 outils de suivi) et un registre des 52 modules SCORE existants. Les champs génériques sont des propositions de saisie, pas des protocoles validés. Les sources Kinesport servent de repérage documentaire; les sources publiques sont dans sources-publiques.json. Les fiches originales, textes de questionnaires et photos ne sont pas reproduits.

## Fichiers
- fiches-tests.json : champs de saisie propres à chaque test, type et unité de résultat, référence, calcul déclaratif si documenté, normes, interprétations, statut et complétude.
- scores-existants.json : registre par identifiant stable, référence vers les questionnaires existants, sans recopier les items. QuickDASH : formule officielle explicitée, moteur historique inchangé.
- sources-publiques.json : bibliographie consultée, URL et type de preuve.
- templates.json : liens par identifiant/version (24 propositions), aucun test dupliqué.
- calculs.mjs et calculs.test.mjs : prototype pur de calcul, indépendant du logiciel clinique.

## Principes
Chaque résultat est distinct d'un diagnostic. Une mesure directe n'a pas besoin d'un score arbitraire ; positif/négatif est un résultat qualitatif. Les scores ne sont jamais calculés à partir de champs non renseignés transformés en zéro. Un état non réalisé / contre-indiqué / non interprétable empêche le calcul. Les unités, protocole, variante, côté, appareil et moment de mesure doivent être conservés avec le résultat. Les valeurs numériques des PROMs sont distinctes de leurs libellés officiels ; droits et versions linguistiques à contrôler. Les champs "Item 1" etc. sont uniquement des emplacements de cotations provenant d'un formulaire officiel autorisé, pas des questionnaires utilisables seuls.

Normes: distinguer distribution de population, seuil diagnostique, MDC, MCID, seuil d'objectif, sens du score. Les moyennes CDC et IC95 de la moyenne ne sont pas des limites individuelles. Aucun seuil ne doit être appliqué sans compatibilité de population et protocole. Les données non trouvées restent vides et signalées. Le champ recherche indique où la recherche individuelle reste à mener. Le moteur ne déclenche aucun diagnostic, aucune décision thérapeutique ni autorisation de retour au sport.

## Statut et limites
Toutes les fiches sont désactivées et requièrent une validation clinique. Les règles arithmétiques et seuils renseignés sont documentés, mais les formulaires de saisie restent des propositions à relire. Une recherche bibliographique initiale a été réalisée sur les outils prioritaires et certaines mesures et tests diagnostiques ; pas de revue systématique individuelle pour les 130 fiches. Les références normatives manquantes ne sont ni extrapolées ni inventées. Les modèles existants n'ont pas été cliniquement audités. Les doublons sémantiques (Tegner, squat unipodal, step-down, Harris et Lysholm) sont à consolider après vérification des variantes ; les IDs historiques sont conservés pour ne pas casser les références. Les fiches de source protégée et les performances non vérifiées ne sont pas importées. Pas de modification de l'application ni de main.

Pour intégrer : valider la fiche et les droits, créer les questions officielles si autorisé, vérifier les unités et les règles des valeurs manquantes, écrire les cas de test de référence, adapter l'interface pour afficher champs/sous-scores et persister la version du test, puis activer explicitement. Ne pas remplacer les bilans patients passés par une version nouvelle.
