import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'atelier-1',
        loadComponent: () =>
            import('./atelier-1-fundamentals/atelier-1-fundamentals.component').then(
                (m) => m.Atelier1FundamentalsComponent
            ),
    },
    {
        path: 'atelier-2',
        loadComponent: () =>
            import('./atelier-2-vision/atelier-2-vision.component').then(
                (m) => m.Atelier2VisionComponent
            ),
    },
    {
        path: 'atelier-3',
        loadComponent: () =>
            import('./atelier-3-structured-output/atelier-3-structured-output.component').then(
                (m) => m.Atelier3StructuredOutputComponent
            ),
    },
    {
        path: 'atelier-4',
        loadComponent: () =>
            import('./atelier-4-function-calling/atelier-4-function-calling.component').then(
                (m) => m.Atelier4FunctionCallingComponent
            ),
    },
    {
        path: 'atelier-5',
        loadComponent: () =>
            import('./atelier-5-embeddings-rag/atelier-5-embeddings-rag.component').then(
                (m) => m.Atelier5EmbeddingsRagComponent
            ),
    },
    {
        path: '',
        redirectTo: 'atelier-1',
        pathMatch: 'full',
    },
];
