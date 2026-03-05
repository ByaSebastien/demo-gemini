import { Component, WritableSignal, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../core/services/gemini.service';
import { Content } from '../core/models/gemini.models';
import { forkJoin, map } from 'rxjs';

interface SearchResult {
    question: string;
    context: string;
    answer: string;
}

@Component({
    selector: 'app-atelier-5-embeddings-rag',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './atelier-5-embeddings-rag.component.html',
    styleUrls: ['./atelier-5-embeddings-rag.component.scss']
})
/**
 * @Component Atelier5EmbeddingsRagComponent
 * @description
 * Cet atelier implémente un pattern fondamental en IA : le RAG (Retrieval-Augmented Generation).
 * Il s'agit d'une recherche sémantique qui permet de "nourrir" le LLM avec des informations
 * pertinentes et à jour avant de lui demander de répondre à une question. Cela résout le problème
 * de la connaissance figée du modèle et permet de baser ses réponses sur des données privées.
 */
export class Atelier5EmbeddingsRagComponent {
    private geminiService = inject(GeminiService);

    /**
     * @property {string[]} knowledgeBase
     * @description
     * Une base de connaissance simplifiée. Dans un cas réel, ces données proviendraient
     * d'une base de données, d'une documentation ou d'une API. C'est sur ce corpus
     * que la recherche sémantique va s'opérer.
     */
    private knowledgeBase: string[] = [
        "Les composants autonomes (Standalone Components) dans Angular simplifient l'architecture en réduisant la dépendance aux NgModules.",
        "Les signaux (Signals) sont un nouveau système de réactivité dans Angular pour une détection de changements plus fine et performante.",
        "La similarité cosinus est une mesure qui calcule le cosinus de l'angle entre deux vecteurs non nuls dans un espace multidimensionnel.",
        "Le Lazy Loading dans Angular permet de charger les fonctionnalités de l'application à la demande, améliorant ainsi le temps de chargement initial.",
        "Les formulaires réactifs (Reactive Forms) offrent un modèle de programmation plus explicite et prédictible pour gérer les entrées de formulaire."
    ];

    question: WritableSignal<string> = signal('');
    searchResult: WritableSignal<SearchResult | null> = signal(null);

    /**
     * @method search
     * @description
     * C'est le cœur de la logique RAG. Le processus se déroule en 4 étapes :
     * 1. **Embedding de la question**: La question de l'utilisateur est transformée en vecteur numérique (embedding)
     *    pour capturer son sens sémantique.
     * 2. **Embedding des documents**: Chaque document de notre base de connaissance est également transformé en vecteur.
     *    (Dans une app réelle, cette étape serait pré-calculée et stockée dans une base de données vectorielle).
     * 3. **Recherche de similarité**: On calcule la similarité (ici, un simple produit scalaire) entre le vecteur de la
     *    question et tous les vecteurs de documents pour trouver le document le plus pertinent.
     * 4. **Génération Augmentée**: Le document le plus pertinent est injecté dans le prompt final envoyé au LLM,
     *    lui donnant le contexte nécessaire pour formuler une réponse factuelle et précise.
     */
    async search() {
        const userQuestion = this.question();
        if (!userQuestion) return;

        // 1. Embed the user's question
        const questionEmbedding$ = this.geminiService.embedContent(userQuestion);

        // 2. Embed all documents in the knowledge base
        const documentEmbeddings$ = this.knowledgeBase.map(doc => this.geminiService.embedContent(doc));

        /**
         * @description
         * **Complexité**: La gestion d'appels API multiples est un défi. `forkJoin` de RxJS est
         * un excellent outil pour paralléliser les appels d'embedding (la question et tous les
         * documents) et n'émettre une valeur que lorsque tous les appels sont terminés. C'est
         * beaucoup plus propre et performant qu'une série de `await` dans une boucle.
         */
        forkJoin([questionEmbedding$, ...documentEmbeddings$]).pipe(
            map(([questionEmb, ...docEmbs]) => {
                const questionVector = questionEmb.embedding.values;
                const docVectors = docEmbs.map(emb => emb.embedding.values);

                // 3. Find the most relevant document
                let bestMatchIndex = -1;
                let maxSimilarity = -Infinity;

                for (let i = 0; i < docVectors.length; i++) {
                    /**
                     * @description
                     * **Lien avec le ML**: Le calcul de la similarité est au cœur du NLP.
                     * On utilise ici un produit scalaire (dot product) comme approximation simple
                     * de la similarité cosinus. Cela mesure "l'alignement" entre les vecteurs
                     * dans un espace de haute dimension, ce qui correspond à leur proximité sémantique.
                     */
                    const similarity = this.dotProduct(questionVector, docVectors[i]);
                    if (similarity > maxSimilarity) {
                        maxSimilarity = similarity;
                        bestMatchIndex = i;
                    }
                }

                return this.knowledgeBase[bestMatchIndex];
            })
        ).subscribe(context => {
            // 4. Generate a response using the context
            const prompt = `
        En te basant sur le contexte suivant, réponds à la question de l'utilisateur.
        Contexte: "${context}"
        Question: "${userQuestion}"
      `;
            const contents: Content[] = [{ parts: [{ text: prompt }], role: 'user' }];
            this.geminiService.generateContent(contents).subscribe(response => {
                this.searchResult.set({
                    question: userQuestion,
                    context: context,
                    answer: response.candidates[0].content.parts[0].text || 'Désolé, je n\'ai pas pu générer de réponse.'
                });
            });
        });
    }

    private dotProduct(vecA: number[], vecB: number[]): number {
        let product = 0;
        for (let i = 0; i < vecA.length; i++) {
            product += vecA[i] * vecB[i];
        }
        return product;
    }
}
