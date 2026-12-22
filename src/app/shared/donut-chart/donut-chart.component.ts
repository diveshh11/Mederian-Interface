import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import type { summaryData } from '../../core/finance.mock';

@Component({
  selector: 'fv-donut-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BaseChartDirective],
  templateUrl: './donut-chart.component.html',
  styleUrl: './donut-chart.component.scss'
})
export class DonutChartComponent {
  readonly levels = input.required<typeof summaryData.levels>();
  readonly segments = computed(() => {
    const { done, ready, medium, low } = this.levels();
    return [
      { label: 'Done', count: done, color: '#c9e1d9' },
      { label: 'High quality & ready', count: ready, color: '#91c3ae' },
      { label: 'Medium quality', count: medium, color: '#368369' },
      { label: 'Low quality / incomplete', count: low, color: '#202c2a' }
    ];
  });
  readonly data = computed(() => ({
    labels: this.segments().map(item => item.label),
    datasets: [{
      data: this.segments().map(item => item.count),
      backgroundColor: this.segments().map(item => item.color),
      borderWidth: 1
    }]
  }));
  readonly options: ChartOptions<'doughnut'> = { cutout: '64%', animation: false };
}
