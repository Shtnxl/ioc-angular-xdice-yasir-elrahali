import { Component, inject, signal } from '@angular/core';
import { PersonajesService } from '../../../services/personajes.service';

@Component({
  imports: [],
  selector: 'app-new-character-page',
  styleUrl: './new-character-page.component.scss',
  templateUrl: './new-character-page.component.html',
})
export class NewCharacterPage {
  private readonly servicio = inject(PersonajesService);

  readonly message = signal('');

  onCrearEjemplo(): void {
    this.servicio
      .crear({ nombre: 'Personaje de prueba', descripcion: 'Creado con POST', clase: 'Mago', nivel: 1 })
      .subscribe({
        next: () => this.message.set('Personaje creado.'),
        error: () => this.message.set('No se ha podido crear el personaje.'),
      });
  }
}