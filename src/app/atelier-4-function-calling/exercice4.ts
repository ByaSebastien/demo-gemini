// Exercice 4: Étendre les capacités avec de nouveaux outils

// Objectif : Ajouter une nouvelle fonction à l'arsenal de l'IA pour
// lui permettre de passer une commande.

// TODO 1: Définir une nouvelle déclaration de fonction.
// - Dans le tableau `tools` du composant, ajoutez une nouvelle `FunctionDeclaration`.
// - Nom de la fonction : `submitOrder`
// - Description : "Passe une commande pour un produit spécifique avec une quantité donnée."
// - Paramètres :
//   - `productName` (string) : Le nom du produit à commander.
//   - `quantity` (number) : La quantité du produit à commander.
//   - Assurez-vous de définir `productName` et `quantity` comme requis (`required`).

// TODO 2: Implémenter la fonction locale correspondante.
// - Créez une nouvelle méthode dans le composant, par exemple `submitOrder(productName: string, quantity: number)`.
// - Cette fonction doit simuler la passation d'une commande (pas besoin d'un vrai appel API).
// - Elle doit retourner un objet avec un statut de confirmation, par exemple :
//   `{ "orderStatus": "Confirmée", "product": productName, "quantity": quantity, "orderId": "XYZ-12345" }`
// - N'oubliez pas d'ajouter des logs système pour tracer l'appel et la réponse de cette fonction.

// TODO 3: Enregistrer la nouvelle fonction dans le registre `availableFunctions`.
// - Ajoutez une entrée dans l'objet `availableFunctions` pour mapper le nom "submitOrder"
//   à votre nouvelle méthode.

// Une fois terminé, vous devriez pouvoir demander à l'IA des choses comme :
// "Commande 5 chaises ergonomiques."
// L'IA devrait d'abord appeler `checkInventory` pour vérifier le stock, puis `submitOrder` pour passer la commande.
