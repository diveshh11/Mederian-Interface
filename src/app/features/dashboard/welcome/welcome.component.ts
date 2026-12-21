import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DashboardState } from '../../../core/dashboard-state.service';
import { analyst } from '../../../core/finance.mock';
import { ActionCardComponent } from '../../../shared/action-card/action-card.component';

import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'fv-welcome',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatExpansionModule, ActionCardComponent],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent {
  readonly state = inject(DashboardState);
  readonly analyst = analyst;
  readonly expanded = signal(true);
}
