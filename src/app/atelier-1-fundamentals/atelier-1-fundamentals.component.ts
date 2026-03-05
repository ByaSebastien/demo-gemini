import { Component, Signal, WritableSignal, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../core/services/gemini.service';
import { Content, HarmBlockThreshold, HarmCategory } from '../core/models/gemini.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atelier-1-fundamentals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './atelier-1-fundamentals.component.html',
  styleUrl: './atelier-1-fundamentals.component.scss'
})
/**
 * @Component Atelier1FundamentalsComponent
 * @description
 * Ce composant est le point d'entrée pour comprendre les interactions de base avec l'API Gemini.
 * Il se concentre sur trois aspects fondamentaux :
 * 1. La gestion des prompts textuels simples.
 * 2. Le réglage des paramètres clés de l'IA comme la `température` pour contrôler la créativité.
 * 3. La configuration des `Safety Settings` pour modérer le contenu.
 * Il utilise les signaux Angular pour une réactivité state-of-the-art de l'interface utilisateur.
 */
export class Atelier1FundamentalsComponent {
  private geminiService = inject(GeminiService);

  /**
   * @property {WritableSignal<number>} temperature
   * @description
   * Signal pour contrôler le paramètre 'temperature' de l'API Gemini.
   * La température influence le degré de "créativité" ou d'aléa du modèle.
   * - Une valeur proche de 0 rend le modèle plus déterministe et factuel (moins de "prise de risque").
   * - Une valeur proche de 1 le rend plus créatif et peut conduire à des "hallucinations".
   * Ce concept est lié au déterminisme en ML : on contrôle à quel point la sortie est prévisible.
   */
  temperature: WritableSignal<number> = signal(0.5);
  topP: WritableSignal<number> = signal(0.95);

  /**
   * @property {WritableSignal<{...}[]>} safetySettings
   * @description
   * Signal pour configurer les filtres de sécurité de l'API.
   * C'est une application directe de la gestion de l'éthique et des biais en IA.
   * On définit ici un seuil de blocage pour différentes catégories de contenu potentiellement dangereux.
   * Cela permet d'éviter que le modèle ne génère des réponses inappropriées, un enjeu majeur en IA responsable.
   */
  safetySettings: WritableSignal<{ category: HarmCategory, threshold: HarmBlockThreshold }[]> = signal([
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  ]);

  /**
   * @property {WritableSignal<Content[]>} messages
   * @description
   * **Angular Best Practice**: Utilisation d'un WritableSignal pour le state management local.
   * Ce signal stocke l'historique de la conversation. L'avantage des signaux ici est leur
   * réactivité "granulaire". Quand un nouveau message est ajouté, seul le DOM dépendant
   * directement de ce signal sera notifié pour un rafraîchissement, ce qui est plus performant
   * que la détection de changement par zone des Observables pour des mises à jour fréquentes de l'UI.
   */
  messages: WritableSignal<Content[]> = signal([]);
  userInput: WritableSignal<string> = signal('');

  // Computed signal for chat history
  chatHistory: Signal<Content[]> = computed(() => this.messages());

  harmCategories = Object.values(HarmCategory);
  harmBlockThresholds = Object.values(HarmBlockThreshold);

  /**
   * @method sendMessage
   * @description
   * Gère la logique d'envoi d'un message à l'API Gemini.
   * Le processus est le suivant :
   * 1. Ajoute le message de l'utilisateur à l'historique local pour une mise à jour instantanée de l'UI.
   * 2. Envoie l'historique complet à l'API. Envoyer l'historique (plutôt que juste le dernier message)
   *    donne au modèle le contexte de la conversation, ce qui est crucial pour des réponses pertinentes.
   * 3. Met à jour l'historique avec la réponse du modèle une fois reçue.
   */
  sendMessage() {
    const prompt = this.userInput();
    if (!prompt) return;

    const userMessage: Content = { parts: [{ text: prompt }], role: 'user' };
    this.messages.update(currentMessages => [...currentMessages, userMessage]);
    this.userInput.set('');

    /**
     * @description
     * **Point Critique**: C'est l'appel effectif à l'API.
     * Notez qu'on passe l'historique complet (`this.messages()`) pour donner du contexte au modèle.
     * Les paramètres `temperature` et `topP` sont également passés, influençant directement la nature de la réponse.
     */
    this.geminiService.generateContent(this.messages(), {
      temperature: this.temperature(),
      topP: this.topP(),
    }).subscribe(response => {
      const modelMessage: Content = response.candidates[0].content;
      this.messages.update(currentMessages => [...currentMessages, modelMessage]);
    });
  }

  /**
   * @method updateSafetySetting
   * @param {number} index L'index du paramètre de sécurité à modifier.
   * @param {HarmBlockThreshold} threshold Le nouveau seuil de blocage.
   * @description
   * Met à jour un des filtres de sécurité. L'utilisation de `update` sur le signal
   * garantit que la modification est immuable, ce qui est une bonne pratique pour
   * la prédictibilité de l'état de l'application.
   */
  updateSafetySetting(index: number, threshold: HarmBlockThreshold) {
    this.safetySettings.update(settings => {
      const newSettings = [...settings];
      newSettings[index] = { ...newSettings[index], threshold };
      return newSettings;
    });
  }
}
