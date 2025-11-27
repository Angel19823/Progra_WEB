import { Routes } from '@angular/router';
import { RegistroProducto } from './pages/registro-producto/registro-producto';
import { Formulario }  from './components/formulario/formulario';
import { App } from './app';

export const routes: Routes = [
    {path: '', redirectTo: 'inicio', pathMatch: 'full'},
    {path: 'registro-producto', component: RegistroProducto},
    {path: 'inicio', component: Formulario}
];
  