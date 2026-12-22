import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'fv-gauge-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BaseChartDirective],
  templateUrl: './gauge-chart.component.html',
  styleUrl: './gauge-chart.component.scss'
})
export class GaugeChartComponent {
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  readonly data = computed(() => ({
    datasets: [{
      data: [this.value(), 100 - this.value()],
      backgroundColor: ['#00694e', '#dceee7'],
      borderWidth: 0
    }]
  }));
  readonly options: ChartOptions<'doughnut'> = {
    rotation: -90, circumference: 180, cutout: '79%',
    aspectRatio: 2, animation: false, events: []
  };
}
