# Jour 2 : Concepts Avancés et Bonnes Pratiques

Maintenant que vous maîtrisez les bases, nous allons explorer des techniques plus avancées pour créer des applications IA sophistiquées et responsables.

## 1. Le Function Calling : Donner des Super-pouvoirs à votre IA

Par défaut, un LLM est une "boîte noire" : il ne peut ni accéder à des informations en temps réel ni interagir avec des systèmes externes. Le **Function Calling** change la donne en permettant au modèle de demander l'exécution de fonctions que vous, le développeur, avez définies dans votre code.

### Le Cycle du Function Calling

Le processus se déroule en plusieurs étapes, formant une boucle de communication :

1.  **L'Utilisateur Demande :** L'utilisateur pose une question qui nécessite une information externe.
    > *Utilisateur : "Quel est le stock actuel pour la chaise ergonomique ?"*

2.  **L'IA Planifie :** Le modèle détecte que pour répondre, il a besoin d'exécuter une fonction. Au lieu de répondre, il génère un objet JSON spécial demandant l'appel d'une de vos fonctions.
    > *Réponse de l'IA (pour le code) : `{ "functionCall": { "name": "checkInventory", "args": { "productName": "chaise ergonomique" } } }`*

3.  **Votre Code Exécute :** Votre application reçoit cet objet. Vous analysez le nom de la fonction (`checkInventory`) et les arguments (`productName`). Vous exécutez votre propre fonction TypeScript/Python/etc. qui, par exemple, interroge votre base de données.
    > *Code local : `const stock = db.products.find({ name: "chaise ergonomique" }).stock; // Retourne 82`*

4.  **Vous Renvoyez le Résultat :** Vous faites un second appel à l'API Gemini, en incluant le résultat de votre fonction locale dans l'historique de la conversation.
    > *Nouvel appel API incluant : `{ "functionResponse": { "name": "checkInventory", "response": { "stock": 82 } } }`*

5.  **L'IA Synthétise :** Le modèle reçoit le résultat de la fonction. Il a maintenant le contexte nécessaire pour formuler une réponse finale en langage naturel pour l'utilisateur.
    > *Réponse finale de l'IA (pour l'utilisateur) : "Le stock actuel pour la chaise ergonomique est de 82 unités."*

C'est une technique puissante pour connecter les LLMs à n'importe quelle API, base de données ou service externe.

---

## 2. Sécurité et Confidentialité : Une Priorité Absolue

Lorsque vous envoyez des données à une API externe comme celle de Gemini, vous devez être extrêmement vigilant quant à la sécurité et à la confidentialité, en particulier avec les données des utilisateurs.

### RGPD (Règlement Général sur la Protection des Données)

Le RGPD est une réglementation européenne stricte qui encadre la manière dont les données personnelles sont collectées, traitées et stockées. Même si le traitement est effectué par une IA, vous êtes responsable.

-   **Minimisation des données :** N'envoyez que les données strictement nécessaires. Si l'IA doit résumer un profil utilisateur, envoyez uniquement les champs pertinents, pas l'objet utilisateur complet avec son email, son adresse, etc.
-   **Anonymisation/Pseudonymisation :** Avant d'envoyer les données, remplacez les informations d'identification directe (nom, email) par des identifiants non-significatifs (ex: `user_12345`).
-   **Consentement :** Assurez-vous que l'utilisateur a donné son consentement explicite pour que ses données soient traitées par un service d'IA externe.

### Bonnes Pratiques de Sécurité pour les Développeurs

1.  **Ne Jamais Faire Confiance à l'Entrée Utilisateur :** Un utilisateur pourrait tenter d'injecter des instructions malveillantes dans le prompt (Prompt Injection) pour manipuler l'IA. Validez et nettoyez toujours les entrées.

2.  **Ne Pas Exposer de Données Sensibles dans les Outils :** Lorsque vous définissez les schémas pour le Function Calling, ne demandez jamais à l'IA de manipuler directement des informations sensibles comme des mots de passe ou des clés d'API. Les fonctions locales doivent gérer l'authentification de manière sécurisée.

3.  **Gestion des Clés d'API :**
    -   **Côté Client (Navigateur) :** **NE JAMAIS** stocker votre clé d'API `x-goog-api-key` directement dans votre code Angular/React/Vue. Elle serait visible par n'importe qui.
    -   **Bonne Pratique :** Votre application front-end doit appeler votre propre back-end (Node.js, Python, etc.). C'est votre back-end qui doit stocker la clé d'API de manière sécurisée (variables d'environnement) et qui est le seul à être autorisé à appeler l'API de Gemini.

    **Flux sécurisé :** `Navigateur du client` <-> `Votre Serveur Back-end` <-> `API Gemini`

4.  **Journalisation (Logging) :** Soyez prudent avec ce que vous enregistrez. Évitez de logger des données personnelles brutes. Enregistrez plutôt des métadonnées (ex: "L'utilisateur 123 a demandé un résumé de commande") plutôt que le contenu complet de la commande.

En adoptant ces pratiques, vous pouvez construire des applications IA puissantes tout en protégeant les données de vos utilisateurs et en respectant la réglementation.
