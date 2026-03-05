import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface NavLink {
    path: string;
    title: string;
}

@Component({
    selector: 'app-nav',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './nav.component.html',
    styleUrls: ['./nav.component.scss']
})
export class NavComponent {
    ateliers: NavLink[] = [
        { path: '/atelier-1', title: 'Fundamentals' },
        { path: '/atelier-2', title: 'Vision' },
        { path: '/atelier-3', title: 'Structured Output' },
        { path: '/atelier-4', title: 'Function Calling' },
        { path: '/atelier-5', title: 'Embeddings & RAG' },
    ];
}
