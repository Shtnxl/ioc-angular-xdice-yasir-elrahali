import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Personaje } from '../../models/personaje.model';
import { PersonajesService } from '../../services/personajes.service';

type Tab = 'detalle' | 'atributos' | 'fecha';

type DetailState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ok'; character: Personaje };

function toTab(value: string | null): Tab {
  return value === 'atributos' || value === 'fecha' ? value : 'detalle';
}

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-detail-page',
  styleUrl: './detail-page.component.scss',
  templateUrl: './detail-page.component.html',
})
export class DetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(PersonajesService);

  readonly tab = toSignal(
    this.route.queryParamMap.pipe(map((params) => toTab(params.get('tab')))),
    { initialValue: 'detalle' as Tab },
  );

  readonly state = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) =>
        this.service.getById(id).pipe(
          map((character): DetailState => ({ status: 'ok', character })),
          catchError(() => of<DetailState>({ status: 'error' })),
          startWith<DetailState>({ status: 'loading' }),
        ),
      ),
    ),
    { initialValue: { status: 'loading' } as DetailState },
  );

  onBack(): void {
    this.router.navigate(['/personajes']);
  }
}