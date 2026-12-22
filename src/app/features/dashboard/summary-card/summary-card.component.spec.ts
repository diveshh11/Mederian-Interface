import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { Chart } from 'chart.js';
import { DashboardState } from '../../../core/dashboard-state.service';
import { WidgetId, widgets } from '../../../core/finance.mock';
import { SummaryCardComponent } from './summary-card.component';

describe('Executive summary', () => {
  function render(id: WidgetId) {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideNoopAnimations()] });
    const fixture = TestBed.createComponent(SummaryCardComponent);
    fixture.componentRef.setInput('widget', widgets.find(widget => widget.id === id));
    fixture.detectChanges();
    const card: HTMLElement = fixture.nativeElement;
    expect(card.querySelector('svg')).toBeNull();
    return { fixture, card, state: TestBed.inject(DashboardState) };
  }

  it('updates the donut, pending action and workflow from the same Levels counts', () => {
    const { fixture, card, state } = render('levels');
    const chart = Chart.getChart(card.querySelector('canvas')!)!;
    expect(chart.data.datasets[0].data).toEqual([7, 1, 1, 1]);

    state.summary.update(data => ({ ...data, levels: { done: 9, ready: 0, medium: 1, low: 0 } }));
    fixture.detectChanges();
    expect(chart.data.datasets[0].data).toEqual([9, 0, 1, 0]);
    expect(card.textContent).toContain('1 entity remaining');
    expect(state.tasks().find(task => task.id === 'levels')?.count).toBe(1);
    expect(state.stages().find(stage => stage.id === 'levels')?.progress).toBe(90);

    state.summary.update(data => ({ ...data, levels: { done: 10, ready: 0, medium: 0, low: 0 } }));
    fixture.detectChanges();
    expect(state.tasks().some(task => task.id === 'levels')).toBeFalse();
    expect(card.textContent).toContain('All entities signed off');
  });

  it('highlights only the stage scheduled for the selected calendar day', () => {
    const { fixture, card, state } = render('overview');
    const dates = Array.from(card.querySelectorAll('time'), time => time.textContent);
    expect(dates).toEqual(['Oct 11', 'Oct 12', 'Oct 13', 'Oct 14', 'Oct 15']);
    const current = () => card.querySelector('[aria-current="date"] span')?.textContent;
    expect(current()).toBe('Equities');
    state.selectedDate.set(new Date(2026, 9, 14));
    fixture.detectChanges();
    expect(current()).toBe('Levels');
    state.selectedDate.set(new Date(2026, 10, 14));
    fixture.detectChanges();
    expect(current()).toBeUndefined();
  });

  it('updates stage progress and completion text together', () => {
    const { fixture, card, state } = render('overview');
    state.summary.update(data => ({ ...data, equities: { done: 10, pending: 0 } }));
    fixture.detectChanges();
    expect(card.querySelector('.done')?.getAttribute('aria-label')).toBe('Equities 100% complete');
    expect(card.textContent).toContain('2 of 5 stages complete');
  });

  for (const id of ['fixes', 'controls'] as const) {
    it(`distinguishes zero affected ${id} from no data`, () => {
      const { fixture, card, state } = render(id);
      const canvas = card.querySelector('canvas')!;
      const chart = Chart.getChart(canvas)!;
      state.summary.update(data => ({ ...data, [id]: { affected: 0, total: 20 } }));
      fixture.detectChanges();
      expect(chart.data.datasets[0].data).toEqual([0, 100]);
      expect(card.textContent).toContain('0% of');

      state.summary.update(data => ({ ...data, [id]: { affected: 0, total: 0 } }));
      fixture.detectChanges();
      expect(Chart.getChart(canvas)).toBeUndefined();
      expect(card.textContent).toContain('for this period');
    });
  }
});
