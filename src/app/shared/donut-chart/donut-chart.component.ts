import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';


@Component({
  selector: 'fv-donut-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './donut-chart.component.html',
  styleUrl: './donut-chart.component.scss'
})
export class DonutChartComponent {
  readonly data = input.required<readonly { label: string; count: number; color: string }[]>();
  readonly segments = computed(() => {
    const total = this.data().reduce((sum, item) => sum + item.count, 0);
    // The SVG uses pathLength="100", so each slice starts at the cumulative percentage.
    let start = 0;
    return this.data().map(item => {
      const size = total ? 100 * item.count / total : 0;
      const segment = { ...item, size, start };
      start += size;
      return segment;
    });
  });
}
