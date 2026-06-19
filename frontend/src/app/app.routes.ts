import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { TemasComponent } from './features/temas/temas.component';
import { AprendicesListComponent } from './features/aprendices/aprendices-list.component';
import { AprendizDetailComponent } from './features/aprendices/aprendiz-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'aprendices', pathMatch: 'full' },
      { path: 'temas', component: TemasComponent },
      { path: 'aprendices', component: AprendicesListComponent },
      { path: 'aprendices/:id', component: AprendizDetailComponent },
      { path: '**', redirectTo: 'aprendices' },
    ],
  },
];
