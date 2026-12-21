import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';


@Component({
  selector: 'fv-gauge-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gauge-chart.component.html',
  styleUrl: './gauge-chart.component.scss'
})
export class GaugeChartComponent {
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  readonly angle = computed(() => Math.max(0, Math.min(100, this.value())) * 1.8);
  readonly ticks = Array.from({ length: 101 }, (_, n) => n);
  readonly labels = this.ticks.filter(n => n % 10 === 0);
}
