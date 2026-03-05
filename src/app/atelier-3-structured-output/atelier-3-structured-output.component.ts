import { Component, WritableSignal, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../core/services/gemini.service';
import { TicketComponent } from './components/ticket/ticket.component';
import { Ticket } from './ticket.model';
import { GenerateContentResponse, Content } from '../core/models/gemini.models';

@Component({
    selector: 'app-atelier-3-structured-output',
    standalone: true,
    imports: [CommonModule, FormsModule, TicketComponent],
    templateUrl: './atelier-3-structured-output.component.html',
    styleUrls: ['./atelier-3-structured-output.component.scss']
})
/**
 * @Component Atelier3StructuredOutputComponent
 * @description
 * Cet atelier illustre une des fonctionnalités les plus puissantes de l'API Gemini :
 * la capacité à forcer le modèle à retourner une sortie structurée (JSON) plutôt que du texte libre.
 * C'est essentiel pour automatiser des tâches et intégrer l'IA de manière fiable dans des workflows applicatifs.
 */
export class Atelier3StructuredOutputComponent {
    private geminiService = inject(GeminiService);

    emailInput: WritableSignal<string> = signal('');
    extractedTicket: WritableSignal<Ticket | null> = signal(null);

    /**
     * @method extractTicket
     * @description
     * Extrait des informations structurées (un "Ticket") à partir d'un texte brut (un email).
     * Le processus combine deux éléments clés pour garantir une sortie JSON fiable :
     * 1. **Prompt Engineering**: Le prompt lui-même est soigneusement rédigé pour demander explicitement un objet JSON
     *    et décrire la structure attendue (clés et types de valeurs).
     * 2. **Configuration de l'API**: L'option `responseMimeType: 'application/json'` est utilisée. C'est une instruction
     *    forte donnée au modèle pour qu'il formate sa sortie en JSON, réduisant considérablement le risque d'obtenir
     *    un texte mal formaté.
     */
    extractTicket() {
        const email = this.emailInput();
        if (!email) return;

        const prompt = `
      Extrait les informations suivantes de cet email de support et retourne un objet JSON.
      - priority: (Basse, Moyenne, Haute, Critique)
      - category: (Technique, Facturation, Compte, Autre)
      - sentiment: (Positif, Négatif, Neutre)
      - summary: (Un résumé concis du problème)

      Email:
      ${email}
    `;

        const contents: Content[] = [{ parts: [{ text: prompt }], role: 'user' }];

        this.geminiService.generateContent(contents, {
            responseMimeType: 'application/json'
        }).subscribe((response: GenerateContentResponse) => {
            /**
             * @description
             * **Point Critique (pour un dev senior)**: Bien que l'API soit instruite de retourner du JSON,
             * il n'y a pas de garantie absolue à 100%. Le réseau peut échouer, ou le modèle peut (rarement)
             * encore produire une sortie non-conforme. Un code de production robuste DOIT TOUJOURS
             * envelopper le `JSON.parse` dans un bloc `try...catch` pour gérer les erreurs de parsing
             * et éviter un crash de l'application. Une logique de "retry" peut aussi être envisagée.
             */
            try {
                const jsonResponse = JSON.parse(response.candidates[0].content.parts[0].text as string);
                this.extractedTicket.set(jsonResponse as Ticket);
            } catch (e) {
                console.error('Error parsing JSON response', e);
            }
        });
    }
}
