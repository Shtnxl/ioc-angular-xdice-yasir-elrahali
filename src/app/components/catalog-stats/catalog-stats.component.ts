import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Personaje } from '../../models/personaje.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-catalog-stats',
  templateUrl: './catalog-stats.component.html',
})
export class CatalogStats {
  readonly characters = input.required<Personaje[]>();

  readonly countByClass = computed(() => {
    const counts = new Map<string, number>();
    for (const character of this.characters()) {
      counts.set(character.clase, (counts.get(character.clase) ?? 0) + 1);
    }
    return Array.from(counts, ([name, count]) => ({ name, count }));
  });
}