// Exercice 3: Schéma JSON pour l'extraction de tickets

// L'objectif est de définir un schéma JSON clair que l'IA devra respecter.
// Ce schéma garantit que la sortie du modèle est prévisible et peut être
// facilement utilisée dans l'application.

export const ticketSchema = {
    "type": "object",
    "properties": {
        "priority": {
            "type": "string",
            "description": "La priorité du ticket, classée comme Basse, Moyenne, Haute, ou Critique.",
            "enum": ["Basse", "Moyenne", "Haute", "Critique"]
        },
        "category": {
            "type": "string",
            "description": "La catégorie du problème, comme Technique, Facturation, Compte, ou Autre.",
            "enum": ["Technique", "Facturation", "Compte", "Autre"]
        },
        "sentiment": {
            "type": "string",
            "description": "Le sentiment général de l'email, classé comme Positif, Négatif, ou Neutre.",
            "enum": ["Positif", "Négatif", "Neutre"]
        },
        "summary": {
            "type": "string",
            "description": "Un résumé concis du problème décrit dans l'email."
        }
    },
    "required": ["priority", "category", "sentiment", "summary"]
};
