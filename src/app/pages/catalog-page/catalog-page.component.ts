import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FiltrosPersonajes } from '../../components/filtros-personajes/filtros-personajes.component';
import { PersonajeLista } from '../../components/personaje-lista/personaje-lista.component';
import { Filtros } from '../../models/filtros.model';
import { Personaje } from '../../models/personaje.model';
import { PersonajesService } from '../../services/personajes.service';

@Component({
  imports: [FiltrosPersonajes, PersonajeLista],
  selector: 'app-catalog-page',
  styleUrl: './catalog-page.component.scss',
  templateUrl: './catalog-page.component.html',
})
export class CatalogPage implements OnInit {
  private readonly servicio = inject(PersonajesService);
  private readonly router = inject(Router);

  readonly personajes = this.servicio.personajes;
  readonly total = this.servicio.total;
  readonly clases = this.servicio.clases;
  readonly estado = this.servicio.estado;
  readonly error = this.servicio.error;

  ngOnInit(): void {
    this.servicio.buscar({ texto: '', clase: '' });
  }

  onSeleccionar(p: Personaje): void {
    this.router.navigate(['/personajes', p.id]);
  }

  onApply(f: Filtros): void {
    this.servicio.buscar(f);
  }

  onReset(): void {
    this.servicio.buscar({ texto: '', clase: '' });
  }

  onReintentar(): void {
    this.servicio.reintentar();
  }
}