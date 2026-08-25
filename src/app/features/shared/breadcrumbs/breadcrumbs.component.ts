import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

interface Breadcrumb {
  label: string;
  path: string;
}

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './breadcrumbs.component.html',
  styleUrls: ['./breadcrumbs.component.scss']
})
export class BreadcrumbsComponent {
  private readonly router = inject(Router);

  readonly breadcrumbs = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.buildBreadcrumbs())
    ),
    { initialValue: this.buildBreadcrumbs() }
  );

  private buildBreadcrumbs(): Breadcrumb[] {
    const url = this.router.url;
    const crumbs: Breadcrumb[] = [{ label: 'Home', path: '/' }];

    if (url === '/' || url === '/phones') {
      crumbs.push({ label: 'Productos', path: '' });
    } else if (url.startsWith('/phones/')) {
      crumbs.push({ label: 'Productos', path: '/phones' });
      crumbs.push({ label: 'Detalle', path: '' });
    }

    return crumbs;
  }
}