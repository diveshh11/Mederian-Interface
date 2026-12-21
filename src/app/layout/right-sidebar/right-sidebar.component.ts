import { ChangeDetectionStrategy, Component, inject, input, output, viewChild } from '@angular/core';
import { DashboardState } from '../../core/dashboard-state.service';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/icon/icon.component';
import { widgets } from '../../core/finance.mock';
import { MilestonesComponent } from './milestones/milestones.component';

import { MatExpansionModule, MatExpansionPanel, MatExpansionPanelHeader } from '@angular/material/expansion';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'fv-right-sidebar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatExpansionModule, MatSlideToggleModule, MatButtonModule, RouterLink, IconComponent, MilestonesComponent],
  templateUrl: './right-sidebar.component.html',
  styleUrl: './right-sidebar.component.scss'
})
export class RightSidebarComponent {
  readonly state = inject(DashboardState);
  readonly widgets = widgets;
  readonly active = input.required<string>();
  readonly jump = output<string>();
  private readonly contents = viewChild.required<MatExpansionPanel>('contents');
  private readonly heading = viewChild.required<MatExpansionPanelHeader>('heading');

  focusContents(): void {
    this.contents().open();
    this.heading().focus();
  }
}
