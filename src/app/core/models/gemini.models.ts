/**
 * @fileoverview
 * Ce fichier contient l'ensemble des interfaces et types TypeScript qui modélisent
 * les objets de données utilisés pour communiquer avec l'API Google Gemini.
 * Avoir des types stricts comme ceux-ci est une bonne pratique fondamentale pour
 * assurer la robustesse, la prédictibilité et la maintenabilité du code qui interagit
 * avec une API externe.
 */

/**
 * @interface GeminiConfig
 * @description
 * Définit les paramètres optionnels qui peuvent être passés pour configurer
 * le comportement du modèle lors d'un appel. C'est l'interface de contrôle
 * principale pour le développeur.
 */
export interface GeminiConfig {
    model?: string;
    temperature?: number;
    topP?: number;
    maxOutputTokens?: number;
    responseMimeType?: 'text/plain' | 'application/json';
}

/**
 * @enum HarmCategory
 * @description
 * Énumère les différentes catégories de contenu potentiellement dangereux
 * que les filtres de sécurité de l'API peuvent détecter.
 */
export enum HarmCategory {
    HARM_CATEGORY_UNSPECIFIED = 'HARM_CATEGORY_UNSPECIFIED', // Catégorie non spécifiée.
    HARM_CATEGORY_HARASSMENT = 'HARM_CATEGORY_HARASSMENT', // Contenu relevant du harcèlement.
    HARM_CATEGORY_HATE_SPEECH = 'HARM_CATEGORY_HATE_SPEECH', // Contenu relevant du discours haineux.
    HARM_CATEGORY_SEXUALLY_EXPLICIT = 'HARM_CATEGORY_SEXUALLY_EXPLICIT', // Contenu sexuellement explicite.
    HARM_CATEGORY_DANGEROUS_CONTENT = 'HARM_CATEGORY_DANGEROUS_CONTENT', // Contenu dangereux (ex: promotion d'actes illégaux).
}

/**
 * @enum HarmBlockThreshold
 * @description
 * Définit le niveau de sensibilité (ou de sévérité) du blocage pour chaque
 * catégorie de contenu dangereux.
 */
export enum HarmBlockThreshold {
    HARM_BLOCK_THRESHOLD_UNSPECIFIED = 'HARM_BLOCK_THRESHOLD_UNSPECIFIED', // Seuil non spécifié, utilise le défaut de l'API.
    BLOCK_LOW_AND_ABOVE = 'BLOCK_LOW_AND_ABOVE', // Le plus strict : bloque même si la probabilité de danger est faible.
    BLOCK_MEDIUM_AND_ABOVE = 'BLOCK_MEDIUM_AND_ABOVE', // Équilibré (défaut) : bloque si la probabilité est moyenne ou élevée.
    BLOCK_ONLY_HIGH = 'BLOCK_ONLY_HIGH', // Permissif : ne bloque que si la probabilité de danger est élevée.
    BLOCK_NONE = 'BLOCK_NONE', // Le plus permissif : désactive le filtre pour cette catégorie.
}

/**
 * @interface SafetySetting
 * @description
 * Combine une `HarmCategory` avec un `HarmBlockThreshold` pour créer une règle
 * de sécurité spécifique. On peut avoir plusieurs de ces règles par appel.
 */
export interface SafetySetting {
    category: HarmCategory;
    threshold: HarmBlockThreshold;
}

/**
 * @interface GenerationConfig
 * @description
 * Regroupe les paramètres qui influencent directement le processus de génération de texte.
 * C'est un sous-ensemble de la `GeminiConfig`.
 */
export interface GenerationConfig {
    temperature: number;
    topP: number;
    maxOutputTokens: number;
    responseMimeType?: 'text/plain' | 'application/json';
}

/**
 * @interface FunctionDeclaration
 * @description
 * Décrit la signature d'une fonction (un "outil") que le modèle peut demander à exécuter.
 * La `description` est cruciale pour que le modèle comprenne quand utiliser l'outil.
 */
export interface FunctionDeclaration {
    name: string;
    description: string;
    parameters: object; // JSON Schema object
}

/**
 * @interface Tool
 * @description
 * Un conteneur pour une ou plusieurs déclarations de fonctions. C'est ce qui est
 * envoyé à l'API pour l'informer des capacités de notre application.
 */
export interface Tool {
    functionDeclarations: FunctionDeclaration[];
}

/**
 * @interface Part
 * @description
 * Représente un segment unique de contenu dans un prompt. Une requête peut être composée
 * de plusieurs "parts" (ex: un texte, puis une image, puis un autre texte). C'est la brique
 * de base pour les requêtes multimodales et le function calling.
 */
export interface Part {
    text?: string;
    inlineData?: {
        mimeType: string;
        data: string;
    };
    functionCall?: {
        name: string;
        args: { [key: string]: any };
    };
    functionResponse?: {
        name: string;
        response: object;
    };
}

/**
 * @interface Content
 * @description
 * Représente un message complet dans la conversation, incluant son rôle (`user` ou `model`)
 * et ses différentes parties (`Part[]`). L'historique d'une conversation est un tableau de `Content`.
 */
export interface Content {
    parts: Part[];
    role?: 'user' | 'model';
}

/**
 * @interface GenerateContentRequest
 * @description
 * Modélise l'objet complet envoyé au endpoint `generateContent` de l'API.
 */
export interface GenerateContentRequest {
    contents: Content[];
    safetySettings: SafetySetting[];
    generationConfig: GenerationConfig;
    tools?: Tool[];
    systemInstruction?: Content;
}

/**
 * @interface Candidate
 * @description
 * Un candidat de réponse généré par le modèle. La plupart du temps, il n'y en a qu'un,
 * mais l'API peut être configurée pour en proposer plusieurs.
 */
export interface Candidate {
    content: Content;
    finishReason: string;
    index: number;
    safetyRatings: {
        category: HarmCategory;
        probability: string;
    }[];
}

/**
 * @interface GenerateContentResponse
 * @description
 * Modélise la réponse complète reçue du endpoint `generateContent`.
 */
export interface GenerateContentResponse {
    candidates: Candidate[];
    promptFeedback: {
        safetyRatings: {
            category: HarmCategory;
            probability: string;
        }[];
    };
}

/**
 * @interface ContentEmbedding
 * @description
 * Représente un vecteur d'embedding, qui est une liste de nombres flottants
 * capturant le sens sémantique d'un texte.
 */
export interface ContentEmbedding {
    values: number[];
}

/**
 * @interface EmbedContentRequest
 * @description
 * Modélise la requête envoyée au endpoint `embedContent`.
 */
export interface EmbedContentRequest {
    model: string;
    content: Content;
}

/**
 * @interface EmbedContentResponse
 * @description
 * Modélise la réponse reçue du endpoint `embedContent`.
 */
export interface EmbedContentResponse {
    embedding: ContentEmbedding;
}
