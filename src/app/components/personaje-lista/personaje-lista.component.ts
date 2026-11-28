import { ScrollingModule } from '@angular/cdk/scrolling';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Personaje } from '../../models/personaje.model';
import { PersonajeTarjeta } from '../personaje-tarjeta/personaje-tarjeta.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PersonajeTarjeta, ScrollingModule],
  selector: 'app-personaje-lista',
  styleUrl: './personaje-lista.component.scss',
  templateUrl: './personaje-lista.component.html',
})
export class PersonajeLista {
  @Input({ required: true }) personajes!: Personaje[];
  @Input() idSeleccionado: string | null = null;
  @Output() seleccionar = new EventEmitter<Personaje>();

  trackById(_index: number, character: Personaje): string {
    return character.id;
  }
}