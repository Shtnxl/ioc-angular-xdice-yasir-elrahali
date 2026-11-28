import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuthService } from './services/auth.service';

interface Crumb {
  label: string;
  url: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  public appName = 'Xdice';

  readonly crumbs = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.buildCrumbs()),
    ),
    { initialValue: [] as Crumb[] },
  );

  onLogout(): void {
    this.auth.logout();
    this.router.navigate(['/personajes']);
  }

  onSkip(event: Event, target: HTMLElement): void {
    event.preventDefault();
    target.focus();
  }

  private buildCrumbs(): Crumb[] {
    const crumbs: Crumb[] = [];
    let route = this.router.routerState.snapshot.root;
    let url = '';

    while (route.firstChild) {
      route = route.firstChild;
      const segment = route.url.map((s) => s.path).join('/');
      if (segment) {
        url += `/${segment}`;
      }

      const data = route.routeConfig?.data;
      if (data?.['parent']) {
        crumbs.push(data['parent']);
      }
      if (data?.['breadcrumb']) {
        crumbs.push({ label: data['breadcrumb'], url });
      }
    }

    return crumbs;
  }
}