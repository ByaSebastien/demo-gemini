export interface Ticket {
    priority: 'Basse' | 'Moyenne' | 'Haute' | 'Critique';
    category: 'Technique' | 'Facturation' | 'Compte' | 'Autre';
    sentiment: 'Positif' | 'Négatif' | 'Neutre';
    summary: string;
}
