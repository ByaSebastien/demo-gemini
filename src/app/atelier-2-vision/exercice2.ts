// Exercice 2: Analyse d'Images Multiples

// Objectif : Permettre à l'utilisateur de sélectionner plusieurs images
// et de demander à l'IA de les comparer.

// TODO 1: Modifier le 'dropzone' et l'input de fichier pour accepter plusieurs fichiers.
// - Mettez à jour l'attribut `multiple` sur l'input de type `file`.
// - Ajustez la logique de `handleFile` pour gérer une liste de fichiers (`FileList`).

// TODO 2: Mettre en place un état pour stocker plusieurs fichiers et leurs aperçus.
// - Utilisez un WritableSignal<File[]> pour suivre les fichiers sélectionnés.

// TODO 3: Adapter la méthode d'analyse pour envoyer plusieurs images.
// - La méthode `analyzeFiles` (à renommer) devra itérer sur la liste des fichiers.
// - Convertissez chaque fichier en base64.
// - Construisez une requête `generateMultimodal` avec un `Content` qui contient plusieurs parties
//   (une pour le texte, et une pour chaque image).

// Exemple de structure de `Content` pour plusieurs images :
/*
const contents: Content[] = [
  {
    parts: [
      { text: "Compare ces deux images et décris leurs différences et similitudes." },
      { inlineData: { mimeType: 'image/jpeg', data: imageBase64_1 } },
      { inlineData: { mimeType: 'image/png', data: imageBase64_2 } },
    ],
    role: 'user',
  },
];
*/

// TODO 4: Afficher les résultats de la comparaison.
// - La réponse de l'IA devrait apparaître dans la zone de résultat.
