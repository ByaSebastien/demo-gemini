import { Component, WritableSignal, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../core/services/gemini.service';
import { Content, Tool } from '../core/models/gemini.models';

interface SystemLog {
    type: 'info' | 'api-call' | 'api-response' | 'function-call' | 'function-response';
    message: string;
    data?: any;
}

@Component({
    selector: 'app-atelier-4-function-calling',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './atelier-4-function-calling.component.html',
    styleUrls: ['./atelier-4-function-calling.component.scss']
})
/**
 * @Component Atelier4FunctionCallingComponent
 * @description
 * Cet atelier est au cœur de la création d'agents IA autonomes. Il démontre le concept
 * de "Function Calling" (ou utilisation d'outils), qui permet au LLM de ne pas se contenter de
 * répondre, mais de demander l'exécution de code local (TypeScript) pour obtenir des informations
 * du monde réel ou interagir avec des systèmes externes.
 */
export class Atelier4FunctionCallingComponent {
    private geminiService = inject(GeminiService);

    messages: WritableSignal<Content[]> = signal([]);
    userInput: WritableSignal<string> = signal('');
    systemLogs: WritableSignal<SystemLog[]> = signal([]);

    /**
     * @property {Tool[]} tools
     * @description
     * **Pédagogie**: C'est la déclaration des "super-pouvoirs" que nous donnons à l'IA.
     * On décrit les fonctions que notre code peut exécuter, en utilisant un schéma JSON pour
     * spécifier le nom, la description et les paramètres. La qualité de la `description` est
     * CRUCIALE : c'est sur cette base que le LLM décide s'il doit utiliser l'outil pour
     * répondre à la question de l'utilisateur.
     */
    tools: Tool[] = [
        {
            functionDeclarations: [
                {
                    name: 'checkInventory',
                    description: 'Vérifie la disponibilité et le stock d\'un produit spécifique.',
                    parameters: {
                        type: 'object',
                        properties: {
                            productName: {
                                type: 'string',
                                description: 'Le nom du produit à vérifier.'
                            }
                        },
                        required: ['productName']
                    }
                },
                {
                  name: 'getProductName',
                  description: 'Recupère le productName sur base d\'un productId',
                  parameters: {
                    type: 'object',
                    properties: {
                      productId: {
                        type: 'number',
                        description: 'L\'id su produit qu\'on veut recupérer.'
                      }
                    },
                    required: ['productId']
                  }
                },
              {
                name: 'getAvailableHotelByCountry',
                description: 'Recupère les hotel disponible dans un pays',
                parameters: {
                  type: 'object',
                  properties: {
                    country: {
                      type: 'string',
                      description: 'Le nom du pays pour lequel on veut retrouver les hotel disponible'
                    }
                  },
                  required: ['country']
                }
              },
              {
                name: 'getAvailableRoomByHotel',
                description: 'Recupère les chambres disponible dans un hotel',
                parameters: {
                  type: 'object',
                  properties: {
                    hotelNameOrCity: {
                      type: 'string',
                      description: 'Le nom de l\'hotel pour lequel on veut retrouver les chambres disponible'
                    }
                  },
                  required: ['hotelNameOrCity']
                }
              },
              {
                name: 'bookHotelRoom',
                description: 'Valide la réservation d\'un hotel',
                parameters: {
                  type: 'object',
                  properties: {
                    hotelId: {
                      type: 'number',
                      description: 'L\'id de l\'hotel ou on reserve'
                    },
                    room: {
                      type: 'number',
                      description: 'Le numero de chambre de l\'hotel ou on reserve'
                    }
                  },
                  required: ['hotelId','room']
                }
              },
            ]
        }
    ];

    /**
     * @property {{ [key: string]: Function }} availableFunctions
     * @description
     * Un simple registre (ou "dispatcher") qui mappe le nom d'une fonction (tel que défini dans `tools`)
     * à son implémentation effective en TypeScript. C'est le pont entre la demande de l'IA
     * et notre code exécutable.
     */
    private availableFunctions: { [key: string]: Function } = {
        checkInventory: this.checkInventory.bind(this),
        getProductName: this.getProductName.bind(this),
        getAvailableHotelByCountry: this.getAvailableHotelByCountry.bind(this),
        getAvailableRoomByHotel: this.getAvailableRoomByHotel.bind(this),
        bookHotelRoom: this.bookHotelRoom.bind(this),
    };

    /**
     * @method checkInventory
     * @param {string} productName Le nom du produit à vérifier.
     * @returns {object} Un objet contenant le stock du produit.
     * @description
     * Implémentation concrète d'une fonction locale. Ici, elle est fictive, mais dans une
     * application réelle, c'est ici qu'on ferait un appel à une base de données ou à une API interne.
     */
    private checkInventory(productName: string): object {
        this.log('function-call', `Exécution de checkInventory avec le produit: ${productName}`);
        // Logique de vérification d'inventaire fictive
        const stock = Math.floor(Math.random() * 100);
        const response = { productName, stock };
        this.log('function-response', 'Réponse de la fonction locale.', response);
        return response;
    }

    private getProductName(productId: number): object {
      this.log('function-call', `Exécution de getProductName avec l' id: ${productId}`);
      this.log('function-response', 'Réponse de la fonction locale.', 'Bass Fender');
      return { productName: 'Bass Fender'};
    }

    private getAvailableHotelByCountry(country: string): object {
      this.log('function-call', `Exécution de getAvailableHotelByCountry avec le pays: ${country}`);
      const response = {
        results: [
          { hotelName: 'Ibis Hotel', city: 'Liege'},
          { hotelName: 'L hotel d\'arlon', city: 'Arlon'},
          { hotelName: 'L hotel de bx', city: 'Bruxelle'},
      ]
    }
      this.log('function-response', 'Réponse de la fonction locale.', response);
      return response;
    }

    private getAvailableRoomByHotel(hotelNameOrCity: string): object {
      this.log('function-call', `Exécution de getAvailableRoomByHotel avec l\'hotel: ${hotelNameOrCity}`);
      const response = {
        results : [
          { room: 1, size: '2 personnes', hotelId: 42},
          { room: 2, size: '3 personnes', hotelId: 42},
          { room: 3, size: '4 personnes', hotelId: 42},
        ]
      };
      this.log('function-response', 'Réponse de la fonction locale.', response);
      return response;
    }

    private bookHotelRoom(hotelId: number, room: number): object {
      this.log('function-call', `Exécution de bookHotelRoom avec l\'hotel: ${hotelId} room : ${room}`);
      const response = { response: 'Réservation validée pour l\'hotel ibis'};
      this.log('function-response', 'Réponse de la fonction locale.', response);
      return response;
    }

    private log(type: SystemLog['type'], message: string, data?: any) {
        this.systemLogs.update(logs => [...logs, { type, message, data }]);
    }

    async sendMessage() {
        const prompt = this.userInput();
        if (!prompt) return;

        const userMessage: Content = { parts: [{ text: prompt }], role: 'user' };
        this.messages.update(msgs => [...msgs, userMessage]);
        this.userInput.set('');
        this.log('info', 'Envoi du message initial de l\'utilisateur.');

        this.callGeminiApi(this.messages());
    }

    /**
     * @method callGeminiApi
     * @param {Content[]} history L'historique actuel de la conversation.
     * @description
     * Cette méthode encapsule la logique de la "boucle de fonction". C'est le cœur de l'atelier.
     * 1. Elle envoie la conversation et les outils disponibles à Gemini.
     * 2. Elle analyse la réponse :
     *    - Si la réponse est un `functionCall`, elle exécute la fonction locale correspondante.
     *    - Elle renvoie ensuite le résultat de la fonction à l'API dans un nouvel appel.
     *    - Si la réponse est un `text`, c'est la réponse finale, et elle l'affiche à l'utilisateur.
     * **Complexité**: La gestion de cette boucle récursive ou itérative est un point critique.
     * Un piège courant est de mal gérer l'historique, en oubliant d'inclure la `functionResponse`,
     * ce qui priverait l'IA du contexte nécessaire pour formuler sa réponse finale.
     */
    private callGeminiApi(history: Content[]) {
        this.log('api-call', 'Appel à l\'API Gemini avec l\'historique et les outils.');
        this.geminiService.generateContent(history, {}, this.tools).subscribe(response => {
            this.log('api-response', 'Réponse reçue de l\'API Gemini.', response);

            const functionCall = response.candidates[0]?.content?.parts[0]?.functionCall;
            if (functionCall) {
                const { name, args } = functionCall;
                const func = this.availableFunctions[name];
                if (func) {
                    const functionResponse = func(...Object.values(args));
                    const functionResponseMessage: Content = {
                        role: 'model',
                        parts: [
                            {
                                functionResponse: {
                                    name,
                                    response: functionResponse
                                }
                            }
                        ]
                    };
                    // **Point Critique**: On ajoute la réponse de la fonction à l'historique
                    // avant de rappeler l'API. Sans cette étape, l'IA ne saurait pas quel
                    // a été le résultat de son appel et ne pourrait pas répondre à l'utilisateur.
                    const newHistory = [...history, functionResponseMessage];
                    this.messages.set(newHistory);
                    this.callGeminiApi(newHistory);
                } else {
                    this.log('info', `Fonction non trouvée: ${name}`);
                }
            } else {
                const modelMessage = response.candidates[0].content;
                this.messages.update(msgs => [...msgs, modelMessage]);
                this.log('info', 'Réponse finale du modèle affichée à l\'utilisateur.');
            }
        });
    }
}
