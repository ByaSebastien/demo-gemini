import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
    Content,
    EmbedContentRequest,
    EmbedContentResponse,
    GeminiConfig,
    GenerateContentRequest,
    GenerateContentResponse,
    HarmBlockThreshold,
    HarmCategory,
    SafetySetting,
    Tool,
} from '../models/gemini.models';

/**
 * @Injectable GeminiService
 * @description
 * Ce service est une abstraction de l'API Google Gemini. Il encapsule la complexité
 * des appels HTTP, la construction des corps de requête et la gestion des différents
 * "endpoints" de l'API (génération de contenu, embedding, etc.).
 * L'objectif est de fournir des méthodes simples et typées aux composants de l'application.
 */
@Injectable({
    providedIn: 'root',
})
export class GeminiService {
    private http = inject(HttpClient);

    private readonly API_URL =
        'https://generativelanguage.googleapis.com/v1beta/models';

    private readonly DEFAULT_CONFIG: Required<GeminiConfig> = {
        model: 'gemini-3.1-flash-lite-preview',
        temperature: 0.5,
        topP: 0.95,
        maxOutputTokens: 10000,
        responseMimeType: 'text/plain',
    };

    private readonly DEFAULT_SAFETY_SETTINGS: SafetySetting[] = [
        {
            category: HarmCategory.HARM_CATEGORY_HARASSMENT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
    ];

    /**
     * @method buildRequestBody
     * @private
     * @description
     * Méthode interne pour construire le corps de la requête standard pour l'API Gemini.
     * Elle fusionne la configuration par défaut avec toute configuration spécifique à l'appel,
     * et ajoute les paramètres de sécurité et les outils (pour le function calling).
     */
    private buildRequestBody(
        contents: Content[],
        config: GeminiConfig,
        tools?: Tool[]
    ): GenerateContentRequest {
        const finalConfig = { ...this.DEFAULT_CONFIG, ...config };
        const { model, ...generationConfig } = finalConfig;

        return {
            contents,
            generationConfig,
            safetySettings: this.DEFAULT_SAFETY_SETTINGS,
            ...(tools && { tools }),
            // systemInstruction:{
            //   parts: [
            //     {
            //       text: 'Tu es un pirate des mers agitées qui a vaincu le kraken tu repond de maniere tres bourue et n\'aime pas perdre ton temps',
            //     },
            //   ],
            // },
        }
    }

    /**
     * @method generateContent
     * @description
     * Méthode principale pour les interactions textuelles et le function calling.
     * Elle prend un historique de conversation (`Content[]`) et peut accepter des outils.
     * @param {Content[]} contents - L'historique de la conversation.
     * @param {GeminiConfig} [config={}] - Configuration optionnelle (température, etc.).
     * @param {Tool[]} [tools] - Outils optionnels pour le function calling.
     * @returns {Observable<GenerateContentResponse>}
     */
    generateContent(
        contents: Content[],
        config: GeminiConfig = {},
        tools?: Tool[]
    ): Observable<GenerateContentResponse> {
        const { model } = { ...this.DEFAULT_CONFIG, ...config };
        const url = `${this.API_URL}/${model}:generateContent`;

        const body = this.buildRequestBody(contents, config, tools);

        return this.http.post<GenerateContentResponse>(url, body);
    }

    /**
     * @method generateMultimodal
     * @description
     * Spécialisée pour les requêtes qui incluent des données non textuelles (images, PDF).
     * @param {string} prompt - Le prompt textuel qui accompagne les données.
     * @param {string} imageBase64 - Les données du fichier encodées en Base64.
     * @param {string} mimeType - Le type MIME du fichier (ex: 'image/jpeg').
     * @param {GeminiConfig} [config={}] - Configuration optionnelle.
     * @returns {Observable<GenerateContentResponse>}
     */
    generateMultimodal(
        prompt: string,
        imageBase64: string,
        mimeType: string,
        config: GeminiConfig = {}
    ): Observable<GenerateContentResponse> {
        const { model } = { ...this.DEFAULT_CONFIG, ...config };
        const url = `${this.API_URL}/${model}:generateContent`;

        const contents: Content[] = [
            {
                parts: [
                    { text: prompt },
                    { inlineData: { mimeType, data: imageBase64 } },
                ],
                role: 'user',
            },
        ];
        const body = this.buildRequestBody(contents, config);

        return this.http.post<GenerateContentResponse>(url, body);
    }

    streamContent(
        prompt: string,
        config: GeminiConfig = {}
    ): Observable<GenerateContentResponse> {
        const { model } = { ...this.DEFAULT_CONFIG, ...config };
        const url = `${this.API_URL}/${model}:streamGenerateContent`;

        const contents: Content[] = [{ parts: [{ text: prompt }], role: 'user' }];
        const body = this.buildRequestBody(contents, config);

        return this.http.post<GenerateContentResponse>(url, body);
    }

    /**
     * @method embedContent
     * @description
     * Fait appel à un modèle spécialisé pour transformer du texte en "embeddings".
     * Un embedding est un vecteur numérique de haute dimension qui représente le sens sémantique du texte.
     * C'est la brique de base pour des fonctionnalités avancées comme la recherche sémantique (RAG).
     * @param {string} text - Le texte à transformer en vecteur.
     * @returns {Observable<EmbedContentResponse>}
     */
    embedContent(text: string): Observable<EmbedContentResponse> {
        const model = 'gemini-embedding-001';
        const url = `${this.API_URL}/${model}:embedContent`;
        const content: Content = { parts: [{ text }], role: 'user' };
        const body: EmbedContentRequest = { model: `models/${model}`, content };

        return this.http.post<EmbedContentResponse>(url, body);
    }
}
