import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatCalendar, MatDatepickerModule } from '@angular/material/datepicker';
import { DashboardState } from '../../../core/dashboard-state.service';
import { milestones, signoffs } from '../../../core/finance.mock';
import { IconComponent } from '../../../shared/icon/icon.component';

function milestone(date: Date): string | undefined {
  const key = date.getFullYear() + '-' + (date.getMonth() + 1);
  const stage = signoffs.find(item => item.date.toDateString() === date.toDateString());
  return stage?.milestone ?? milestones[key]?.[date.getDate()];
}

@Component({
  selector: 'fv-milestones',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatDatepickerModule],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeDateAdapter(), { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }],
  templateUrl: './milestones.component.html',
  styleUrl: './milestones.component.scss'
})
export class MilestonesComponent {
  readonly header = MilestoneHeaderComponent;
  readonly fiscalStartMonth = input(4);
  readonly selected = inject(DashboardState).selectedDate;
  readonly start = this.selected() ?? signoffs[0].date;
  readonly message = computed(() => {
    const day = this.selected();
    return day ? milestone(day) : 'No milestone selected';
  });
  readonly isMilestone = (day: Date) => !!milestone(day);
}

@Component({
  selector: 'fv-milestone-header',
  standalone: true,
  imports: [MatButtonModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="month">
      <button mat-icon-button aria-label="Previous month" (click)="move(-1)"><fv-icon name="left" /></button>
      <strong aria-live="polite">{{ heading() }}</strong>
      <button mat-icon-button aria-label="Next month" (click)="move(1)"><fv-icon name="right" /></button>
    </div>
  `,
  styles: `
    .month { display: flex; align-items: center; justify-content: space-between; text-align: center; font-size: 14px; }
    button { --mdc-icon-button-state-layer-size: 36px; font-size: 15px; padding: 0; }
  `
})
export class MilestoneHeaderComponent {
  private readonly calendar = inject<MatCalendar<Date>>(MatCalendar);
  private readonly owner = inject(MilestonesComponent);
  private readonly month = signal(this.calendar.activeDate);
  readonly heading = computed(() => {
    const date = this.month();
    // The fiscal start month is one-based. With April as month 1 of Q1, October starts Q3.
    const offset = date.getMonth() + 1 - this.owner.fiscalStartMonth();
    const quarter = Math.floor(((offset + 12) % 12) / 3) + 1;
    return date.getFullYear() + ' · Q' + quarter + ' : ' + date.toLocaleString('en-GB', { month: 'long' });
  });

  constructor() {
    // Also handle keyboard navigation across month boundaries.
    this.calendar.stateChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      const next = this.calendar.activeDate;
      const previous = this.month();
      if (previous.getFullYear() !== next.getFullYear() || previous.getMonth() !== next.getMonth()) {
        this.month.set(next);
        this.owner.selected.set(null);
      }
    });
  }

  move(step: number): void {
    const date = this.calendar.activeDate;
    this.calendar.activeDate = new Date(date.getFullYear(), date.getMonth() + step, 1);
  }
}
