import { CdkDragHandle } from '@angular/cdk/drag-drop';
﻿import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { widgets, ratios, quality, actions, stages } from '../../../core/finance.mock';
import { IconComponent } from '../../../shared/icon/icon.component';
import { DonutChartComponent } from '../../../shared/donut-chart/donut-chart.component';
import { GaugeChartComponent } from '../../../shared/gauge-chart/gauge-chart.component';
import { WorkflowDiagramComponent } from '../../../shared/workflow-diagram/workflow-diagram.component';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'fv-summary-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDragHandle, MatCardModule, MatButtonModule, MatTooltipModule, RouterLink, IconComponent, DonutChartComponent, GaugeChartComponent, WorkflowDiagramComponent],
  templateUrl: './summary-card.component.html',
  styleUrl: './summary-card.component.scss'
})
export class SummaryCardComponent {
  readonly widget = input.required<typeof widgets[number]>();
  readonly moveBy = output<number>();
  readonly dismiss = output<void>();
  readonly stages = stages;
  readonly quality = quality;
  readonly remaining = actions.find(action => action.id === 'levels')!.count;
  readonly ratios = ratios;
}
