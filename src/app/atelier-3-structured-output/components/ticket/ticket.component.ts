import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ticket } from '../../ticket.model';

@Component({
    selector: 'app-ticket',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './ticket.component.html',
    styleUrls: ['./ticket.component.scss']
})
export class TicketComponent {
    @Input() ticket: Ticket | null = null;

    getPriorityClass(priority: string) {
        switch (priority) {
            case 'Critique': return 'bg-red-500';
            case 'Haute': return 'bg-orange-500';
            case 'Moyenne': return 'bg-yellow-500';
            case 'Basse': return 'bg-green-500';
            default: return 'bg-gray-500';
        }
    }
}
