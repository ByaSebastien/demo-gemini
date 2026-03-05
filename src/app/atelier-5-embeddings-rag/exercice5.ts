// Exercice 5: Calcul de la Similarité Cosinus

// Objectif : Implémenter manuellement la fonction de similarité cosinus
// pour comprendre comment la pertinence entre les vecteurs est calculée.

// La similarité cosinus est définie par la formule :
// cosineSimilarity(A, B) = (A · B) / (||A|| * ||B||)
// Où :
// - A · B est le produit scalaire (dot product) des vecteurs A et B.
// - ||A|| est la magnitude (ou norme L2) du vecteur A.
// - ||B|| est la magnitude du vecteur B.

function dotProduct(vecA: number[], vecB: number[]): number {
    let product = 0;
    for (let i = 0; i < vecA.length; i++) {
        product += vecA[i] * vecB[i];
    }
    return product;
}

function magnitude(vec: number[]): number {
    // TODO: Calculez la magnitude (norme L2) d'un vecteur.
    // La formule est : sqrt(vec[0]^2 + vec[1]^2 + ... + vec[n]^2)
    let sumOfSquares = 0;
    // Votre code ici...
    return Math.sqrt(sumOfSquares);
}

function cosineSimilarity(vecA: number[], vecB: number[]): number {
    // TODO: Implémentez la formule de la similarité cosinus en utilisant
    // les fonctions `dotProduct` et `magnitude`.
    const dp = dotProduct(vecA, vecB);
    const magA = magnitude(vecA);
    const magB = magnitude(vecB);

    // Assurez-vous de gérer le cas où la magnitude est 0 pour éviter la division par zéro.
    if (magA === 0 || magB === 0) {
        return 0;
    }

    // Votre code ici...
    return 0; // Remplacez par le calcul final
}

// Exemple d'utilisation (décommentez pour tester)
/*
const vector1 = [0.1, 0.2, 0.3];
const vector2 = [0.4, 0.5, 0.6];
const vector3 = [0.8, 0.1, 0.2];

console.log(`Similarité entre v1 et v2 : ${cosineSimilarity(vector1, vector2)}`); // Devrait être élevée
console.log(`Similarité entre v1 et v3 : ${cosineSimilarity(vector1, vector3)}`); // Devrait être plus faible
*/
