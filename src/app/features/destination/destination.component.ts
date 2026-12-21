import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCardModule, MatButtonModule, RouterLink],
  template: `
    <main><mat-card class="panel" appearance="outlined">
      <h1>{{ heading }}</h1>
      <p>This page is reserved for a future release of Finance Vision.</p>
      <a mat-button routerLink="/dashboard">Return to dashboard</a>
    </mat-card></main>
  `,
  styles: 'mat-card { padding: 2rem; min-height: 45vh; gap: 16px; align-items: start; }'
})
export class DestinationComponent {
  readonly heading: string = inject(ActivatedRoute).snapshot.data['heading'];
}
