import { Component, WritableSignal, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService } from '../core/services/gemini.service';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { marked } from 'marked';

@Component({
    selector: 'app-atelier-2-vision',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './atelier-2-vision.component.html',
    styleUrls: ['./atelier-2-vision.component.scss']
})
/**
 * @Component Atelier2VisionComponent
 * @description
 * Ce composant démontre les capacités multimodales de Gemini, en particulier la vision.
 * Il permet aux utilisateurs de téléverser des fichiers (images ou PDF) et de demander
 * une analyse. Le code met en évidence les étapes de préparation des données
 * nécessaires pour les requêtes multimodales.
 */
export class Atelier2VisionComponent {
    private geminiService = inject(GeminiService);
    private sanitizer = inject(DomSanitizer);

    isDragging: WritableSignal<boolean> = signal(false);
    file: WritableSignal<File | null> = signal(null);
    analysisResult: WritableSignal<SafeHtml | null> = signal(null);
    filePreview: WritableSignal<string | ArrayBuffer | null> = signal(null);

    // Méthodes pour gérer le Drag & Drop
    onDragOver(event: DragEvent) {
        event.preventDefault();
        this.isDragging.set(true);
    }

    onDragLeave(event: DragEvent) {
        event.preventDefault();
        this.isDragging.set(false);
    }

    onDrop(event: DragEvent) {
        event.preventDefault();
        this.isDragging.set(false);
        const files = event.dataTransfer?.files;
        if (files && files.length > 0) {
            this.handleFile(files[0]);
        }
    }

    onFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
            this.handleFile(input.files[0]);
        }
    }

    /**
     * @method handleFile
     * @param {File} file Le fichier sélectionné par l'utilisateur.
     * @description
     * Gère le fichier une fois qu'il est sélectionné ou déposé.
     * Met à jour les signaux pour le fichier lui-même et génère un aperçu
     * lisible par le navigateur (Data URL).
     */
    private handleFile(file: File) {
        this.file.set(file);
        this.analysisResult.set(null);

        // Generate preview
        const reader = new FileReader();
        reader.onload = (e) => this.filePreview.set(e.target?.result || null);
        reader.readAsDataURL(file);
    }

    /**
     * @method analyzeFile
     * @description
     * Orchestre l'analyse du fichier téléversé.
     * 1. Convertit le fichier en une chaîne Base64.
     * 2. Construit un prompt contextuel en fonction du type de fichier (image ou PDF).
     * 3. Appelle le service `generateMultimodal` avec le prompt et les données du fichier.
     * 4. Traite la réponse (Markdown) pour l'afficher de manière sécurisée dans le DOM.
     */
    async analyzeFile() {
        const currentFile = this.file();
        if (!currentFile) return;

        /**
         * @description
         * **Point Critique**: La conversion en Base64 est essentielle car les requêtes HTTP
         * ne peuvent pas transporter de données binaires brutes facilement. Le Base64
         * encode le fichier en une chaîne de caractères ASCII, le rendant compatible
         * avec le format JSON de la requête. C'est une étape coûteuse en performance
         * et en consommation de tokens pour les gros fichiers.
         */
        const base64Data = await this.convertFileToBase64(currentFile);
        const mimeType = currentFile.type;

        let prompt = '';
        if (mimeType.startsWith('image/')) {
            prompt = "Analyse cette image en détail. Décris ce que tu vois, les couleurs, les objets, et l'ambiance générale.";
        } else if (mimeType === 'application/pdf') {
            prompt = "Extrait le texte de ce document PDF et présente les informations clés sous forme de tableau Markdown.";
        } else {
            alert("Type de fichier non supporté.");
            return;
        }

        this.geminiService.generateMultimodal(prompt, base64Data, mimeType).subscribe(response => {
            const rawMarkdown = response.candidates[0].content.parts[0].text || '';
            // Utilisation de `marked` pour convertir la réponse Markdown en HTML.
            const html = marked(rawMarkdown);
            // **Angular Best Practice**: `bypassSecurityTrustHtml` est utilisé pour indiquer à Angular
            // que nous faisons confiance au contenu HTML (ici, généré par `marked` à partir de la sortie de l'IA).
            // C'est nécessaire pour empêcher Angular de nettoyer le HTML, ce qui supprimerait le formatage.
            this.analysisResult.set(this.sanitizer.bypassSecurityTrustHtml(html as string));
        });
    }

    /**
     * @method convertFileToBase64
     * @param {File} file Le fichier à convertir.
     * @returns {Promise<string>} Une promesse qui se résout avec la chaîne Base64 (sans le préfixe data URL).
     * @description
     * Fonction utilitaire pour lire un fichier et le convertir en sa représentation Base64.
     * Utilise l'API `FileReader` native du navigateur.
     */
    private convertFileToBase64(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                // On ne garde que la partie de la chaîne après la virgule pour avoir le Base64 pur.
                resolve(result.split(',')[1]);
            };
            reader.onerror = error => reject(error);
            reader.readAsDataURL(file);
        });
    }
}
