import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'registro-producto', pathMatch: 'full' },
  {
    path: 'registro-producto',
    loadComponent: () =>
      import('./pages/registro-producto/registro-producto').then(
        (m) => m.RegistroProducto
      ),
  },
  {
    path: 'personajes',
    loadComponent: () =>
      import('./pages/personajes-simpsons/personajes-simpsons').then(
        (m) => m.PersonajesSimpsons
      ),
  },
  { path: '**', redirectTo: 'registro-producto' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}