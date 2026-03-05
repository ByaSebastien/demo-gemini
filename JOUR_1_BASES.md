# Jour 1 : Les Fondamentaux de l'Interaction avec les LLMs

Bienvenue dans ce cours accéléré sur le développement d'applications avec l'IA générative. Aujourd'hui, nous allons couvrir trois concepts fondamentaux que tout développeur doit maîtriser pour travailler efficacement avec les Grands Modèles de Langage (LLMs) comme Gemini.

## 1. Les Tokens : La Monnaie de l'IA

Chaque interaction avec un LLM, que ce soit une question que vous posez (le *prompt*) ou une réponse que le modèle génère, est mesurée en **tokens**.

### Qu'est-ce qu'un Token ?

Un token n'est pas simplement un mot. C'est une unité de texte que le modèle traite. Un token peut être un mot entier, une partie de mot, un chiffre, ou même un signe de ponctuation.

- `"Hello"` -> 1 token
- `"world"` -> 1 token
- `"Développeur"` -> peut être 2 tokens (`"Dével"` et `"oppeur"`)
- `"!"` -> 1 token

**Règle générale :** 100 tokens correspondent environ à 60-70 mots en français.

### Pourquoi les Tokens sont-ils Cruciaux pour les Développeurs ?

Les tokens ont un impact direct sur deux aspects critiques de votre application :

#### a) Le Coût

Les fournisseurs d'API (comme Google) facturent l'utilisation en fonction du nombre de tokens traités. Chaque appel d'API a un coût pour les **tokens d'entrée (input)** et les **tokens de sortie (output)**.

- **Stratégie :** Soyez concis dans vos prompts. Plus votre prompt est long, plus il est coûteux. De même, si vous demandez au modèle de générer un très long texte, le coût augmentera. Pensez à limiter la longueur maximale de la réponse (`maxOutputTokens`).

#### b) La Fenêtre de Contexte

Chaque modèle a une "fenêtre de contexte" maximale, c'est-à-dire une limite au nombre total de tokens (input + output) qu'il peut gérer en une seule interaction. Par exemple, un modèle peut avoir une fenêtre de 32,768 tokens.

- **Stratégie :** Pour les conversations longues ou les analyses de grands documents, vous devrez mettre en place des stratégies pour gérer cette limite, comme le résumé de l'historique de la conversation ou la division d'un document en plus petits morceaux (chunking).

---

## 2. La Perte (Loss) : Comment l'IA Apprend

La "perte" (ou *loss*) est une mesure de l'imprécision des prédictions d'un modèle lors de son entraînement. C'est un concept fondamental du Machine Learning.

- **Imaginez :** Vous montrez au modèle une image de chat et vous lui demandez "Qu'est-ce que c'est ?". S'il répond "chien", l'écart entre sa prédiction ("chien") et la vérité ("chat") est élevé. C'est la *loss*.
- L'objectif de l'entraînement est de **minimiser cette perte** en ajustant des milliards de paramètres internes au modèle, jusqu'à ce qu'il devienne très précis dans ses prédictions.

### Pourquoi est-ce Important pour un Développeur ?

Vous n'allez pas calculer la *loss* vous-même, mais comprendre ce concept vous aide à saisir pourquoi un modèle peut parfois "halluciner" ou donner des réponses incorrectes. Il n'est pas parfait ; il est le produit d'un processus d'optimisation visant à minimiser une erreur moyenne sur un immense volume de données.

---

## 3. La Température : Le Curseur de Créativité

La **température** est un paramètre que vous, en tant que développeur, pouvez contrôler lors de chaque appel d'API. Elle influence le degré d'aléa (et donc de "créativité") dans les réponses du modèle.

- **Valeurs :** La température varie généralement entre `0.0` et `1.0`.

### Comment ça Marche ?

Pour chaque token à générer, le modèle calcule une probabilité pour tous les tokens possibles dans son vocabulaire.

- **Température basse (proche de 0.0) :** Le modèle devient très déterministe. Il choisira presque toujours le token le plus probable.
  - **Cas d'usage :** Idéal pour des tâches factuelles, comme l'extraction de données, la classification, ou la réponse à des questions précises. La réponse sera plus prévisible et cohérente.
  - **Exemple :** "Quelle est la capitale de la France ?" -> "Paris." (Toujours la même réponse)

- **Température élevée (proche de 1.0) :** Le modèle augmente la probabilité des tokens moins probables. Il devient plus "créatif", "audacieux" et peut générer des textes plus variés et originaux.
  - **Cas d'usage :** Parfait pour la génération de contenu créatif, le brainstorming, l'écriture de poèmes, ou la création de dialogues de chatbot plus naturels et moins répétitifs.
  - **Inconvénient :** Le risque d'hallucination ou de réponses hors sujet augmente.

### Le Conseil du Développeur

Commencez toujours avec une température basse (`0.2` ou `0.3`) pour obtenir des résultats fiables. Augmentez-la progressivement si vous avez besoin de plus de créativité pour votre cas d'usage spécifique. Le bon réglage de la température est la clé pour obtenir le comportement désiré de votre modèle.
