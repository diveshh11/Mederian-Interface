import { BreakpointObserver } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, inject, signal, viewChild, ViewEncapsulation } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { Router, RouterOutlet } from '@angular/router';
import type { DashboardComponent } from '../../features/dashboard/dashboard.component';
import type { DestinationComponent } from '../../features/destination/destination.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { BreadcrumbComponent } from '../breadcrumb/breadcrumb.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { RightSidebarComponent } from '../right-sidebar/right-sidebar.component';

@Component({
  selector: 'fv-main-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BreadcrumbComponent, RouterOutlet, HeaderComponent, FooterComponent,
    MatButtonModule, MatSidenavModule, IconComponent, RightSidebarComponent
  ],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss', './workspace.scss']
})
export class MainLayoutComponent {
  private readonly router = inject(Router);
  private readonly drawer = viewChild.required(MatSidenav);
  private readonly sidebar = viewChild.required(RightSidebarComponent);
  readonly compact = toSignal(inject(BreakpointObserver).observe('(max-width: 1023px)'));
  readonly dashboard = signal<DashboardComponent | null>(null);

  onActivate(page: DashboardComponent | DestinationComponent): void {
    if (this.compact()?.matches) this.drawer().close();
    const dashboard = 'showContents' in page ? page : null;
    this.dashboard.set(dashboard);
    dashboard?.showContents.subscribe(() => this.showContents());
  }

  async showContents(): Promise<void> {
    if (this.compact()?.matches) await this.drawer().open();
    this.sidebar().focusContents();
  }

  async navigate(id: string): Promise<void> {
    if (this.compact()?.matches) await this.drawer().close();
    if (!this.dashboard()) await this.router.navigateByUrl('/dashboard');
    this.dashboard()?.navigate(id);
  }
}
