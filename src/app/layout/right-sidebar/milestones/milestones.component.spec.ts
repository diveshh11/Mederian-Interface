import { TestBed } from '@angular/core/testing';
import { DashboardState } from '../../../core/dashboard-state.service';
import { By } from '@angular/platform-browser';
import { MatCalendar } from '@angular/material/datepicker';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { MilestonesComponent, MilestoneHeaderComponent } from './milestones.component';

describe('Closing milestones', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
  });

  it('shows fiscal Q3 for October and clears selections on month changes', () => {
    const fixture = TestBed.createComponent(MilestonesComponent);
    fixture.detectChanges();
    const header: MilestoneHeaderComponent = fixture.debugElement.query(By.directive(MilestoneHeaderComponent)).componentInstance;
    expect(header.heading()).toContain('Q3');
    expect(fixture.componentInstance.message()).toBe('Review equities');
    header.move(3);
    fixture.detectChanges();
    expect(header.heading()).toContain('2027');
    expect(fixture.componentInstance.selected()).toBeNull();
    header.move(13);
    fixture.detectChanges();
    const calendar: MatCalendar<Date> = fixture.debugElement.query(By.directive(MatCalendar)).componentInstance;
    expect(calendar.activeDate).toEqual(new Date(2028, 1, 1));
    expect(fixture.nativeElement.querySelectorAll('button.mat-calendar-body-cell').length).toBe(29);
  });

  it('only enables days with milestones', () => {
    const fixture = TestBed.createComponent(MilestonesComponent);
    fixture.detectChanges();
    const calendar: MatCalendar<Date> = fixture.debugElement.query(By.directive(MatCalendar)).componentInstance;
    expect(calendar.dateFilter(new Date(2026, 9, 11))).toBeTrue();
    expect(calendar.dateFilter(new Date(2026, 9, 13))).toBeTrue();
    expect(calendar.dateFilter(new Date(2026, 9, 17))).toBeFalse();
    calendar.selectedChange.emit(new Date(2026, 9, 13));
    expect(TestBed.inject(DashboardState).selectedDate()).toEqual(new Date(2026, 9, 13));
    expect(fixture.componentInstance.message()).toBe('Reconcile trial balance');
  });
});
