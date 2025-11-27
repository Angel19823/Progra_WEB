import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { GestionSimpsons } from '../../services/gestion-simpsons';

@Component({
  selector: 'app-personajes-simpsons',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  providers: [GestionSimpsons],
  templateUrl: './personajes-simpsons.html',
  styleUrls: ['./personajes-simpsons.scss'],
})
export class PersonajesSimpsons implements OnInit {
  personajes: any[] = [];
  loading = false;
  error = '';
  selected: any = null;

  constructor(private gs: GestionSimpsons) {}

  ngOnInit(): void {
    this.loadPersonajes();
  }

  loadPersonajes(): void {
    this.loading = true;
    this.error = '';
    this.gs.getPersonajes().subscribe({
      next: (resp: any) => {
        // Soportar dos formas de respuesta: un array directo o { results: [...] }
        const raw = Array.isArray(resp) ? resp : (resp?.results ?? []);
        this.personajes = (raw || []).map((p: any) => {
          const path = p.portrait_path ?? p.image ?? p.thumbnail;
          const imageUrl = path
            ? `https://cdn.thesimpsonsapi.com/500${path}`
            : (p.image || 'https://via.placeholder.com/150');
          return { ...p, imageUrl };
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al obtener los personajes: ', err);
        this.error = 'No se pudieron cargar los personajes. Revisa la consola.';
        this.loading = false;
      },
      complete: () => {
        console.log('Solicitud completada.');
      }
    });
  }

  show(personaje: any) { this.selected = personaje; }
  clearSelection() { this.selected = null; }
}