import { CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, HostListener, inject, output, signal, viewChild } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { DashboardState } from '../../core/dashboard-state.service';
import { NgTemplateOutlet } from '@angular/common';
import { WelcomeComponent } from './welcome/welcome.component';
import { SummaryCardComponent } from './summary-card/summary-card.component';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'fv-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDrag, CdkDropList, MatButtonModule, IconComponent, NgTemplateOutlet, WelcomeComponent, SummaryCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly state = inject(DashboardState);
  readonly showContents = output<void>();
  readonly active = signal('welcome');
  readonly welcome = viewChild.required(WelcomeComponent);

  navigate(id: string): void {
    if (id === 'actions') this.welcome().expanded.set(true);
    // Let Angular update the layout after expanding the welcome panel before scrolling.
    requestAnimationFrame(() => this.scrollToSection(id));
    this.active.set(id);
  }

  private scrollToSection(id: string): void {
    const section = document.getElementById(id);
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }

  @HostListener('window:scroll')
  trackSection(): void {
    const sections = ['welcome', 'actions', ...this.state.visible().map(item => item.id)];
    // Two cards can share a row. Prefer the card focused by the contents link.
    const focused = document.activeElement?.id;
    let current = 'welcome';
    let highestPassed = -Infinity;
    for (const id of sections) {
      const top = document.getElementById(id)?.getBoundingClientRect().top;
      if (top === undefined || top > 110) continue;
      if (top > highestPassed || (top === highestPassed && id === focused)) {
        highestPassed = top;
        current = id;
      }
    }
    this.active.set(current);
  }
}
