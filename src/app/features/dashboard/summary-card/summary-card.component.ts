import { CdkDragHandle } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { ArcElement, DoughnutController, Tooltip } from 'chart.js';
import { provideCharts } from 'ng2-charts';
import { DashboardState } from '../../../core/dashboard-state.service';
import { widgets } from '../../../core/finance.mock';
import { DonutChartComponent } from '../../../shared/donut-chart/donut-chart.component';
import { GaugeChartComponent } from '../../../shared/gauge-chart/gauge-chart.component';
import { WorkflowDiagramComponent } from '../../../shared/workflow-diagram/workflow-diagram.component';

@Component({
  selector: 'fv-summary-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CdkDragHandle, MatCardModule, MatButtonModule, MatIconModule, MatTooltipModule,
    RouterLink, DonutChartComponent, GaugeChartComponent, WorkflowDiagramComponent
  ],
  providers: [provideCharts({ registerables: [DoughnutController, ArcElement, Tooltip] })],
  templateUrl: './summary-card.component.html',
  styleUrl: './summary-card.component.scss'
})
export class SummaryCardComponent {
  readonly widget = input.required<typeof widgets[number]>();
  readonly moveBy = output<number>();
  readonly dismiss = output<void>();
  readonly state = inject(DashboardState);
  readonly completed = computed(() => this.state.stages().filter(stage => stage.progress === 100).length);
  readonly percent = computed(() => {
    const id = this.widget().id;
    if (id !== 'fixes' && id !== 'controls') return null;
    const { affected, total } = this.state.summary()[id];
    return total ? Math.round(100 * affected / total) : null;
  });
}
