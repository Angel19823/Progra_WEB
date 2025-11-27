import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GestionProductos } from '../../services/gestion-productos';

@Component({
  selector: 'app-registro-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-producto.html',
  styleUrls: ['./registro-producto.scss'],
})

export class RegistroProducto {

  estilo= {
    color: 'red'
  }

  producto= {
    codigo:"",
    nombre:"",
    stock: 0
  };

  constructor(private gp: GestionProductos, private router: Router) {}

  guardar() {
    console.log("Intentando guardado: ", this.producto);
  };

  // Nuevos métodos de navegación (ajusta las rutas según tu enrutamiento)
  goInicio() {
    this.router.navigate(['/']);
  }

  goProductos() {
    this.router.navigate(['/productos']);
  }
}
