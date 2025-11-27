import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GestionProductos {
  private productos: any[] = [];

  add(producto: any) {
    this.productos.push(producto);
  }

  list() {
    return [...this.productos];
  }
}
