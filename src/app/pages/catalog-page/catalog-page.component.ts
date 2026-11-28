import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { FiltrosPersonajes } from '../../components/filtros-personajes/filtros-personajes.component';
import { PersonajeLista } from '../../components/personaje-lista/personaje-lista.component';
import { Filtros } from '../../models/filtros.model';
import { Personaje } from '../../models/personaje.model';
import { PersonajesService } from '../../services/personajes.service';
import { CatalogStats } from '../../components/catalog-stats/catalog-stats.component';

@Component({
  imports: [CatalogStats, FiltrosPersonajes, PersonajeLista],
  selector: 'app-catalog-page',
  styleUrl: './catalog-page.component.scss',
  templateUrl: './catalog-page.component.html',
})
export class CatalogPage {
  private readonly servicio = inject(PersonajesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly personajes = this.servicio.personajes;
  readonly total = this.servicio.total;
  readonly clases = this.servicio.clases;
  readonly estado = this.servicio.estado;
  readonly error = this.servicio.error;
  readonly filters = signal<Filtros>({ texto: '', clase: '' });

  constructor() {
    this.route.queryParamMap
      .pipe(
        map((params): Filtros => ({
          texto: params.get('texto') ?? '',
          clase: params.get('clase') ?? '',
        })),
        takeUntilDestroyed(),
      )
      .subscribe((filters) => {
        this.filters.set(filters);
        this.servicio.buscar(filters);
      });
  }

  onSeleccionar(p: Personaje): void {
    this.router.navigate(['/personajes', p.id], { queryParams: { tab: 'detalle' } });
  }

  onApply(f: Filtros): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { texto: f.texto || null, clase: f.clase || null },
    });
  }

  onReset(): void {
    this.onApply({ texto: '', clase: '' });
  }

  onReintentar(): void {
    this.servicio.reintentar();
  }
}