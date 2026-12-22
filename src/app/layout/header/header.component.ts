import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/icon/icon.component';
import { MatMenuModule } from '@angular/material/menu';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, timer } from 'rxjs';
import { DashboardState } from '../../core/dashboard-state.service';
import { analyst } from '../../core/finance.mock';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'fv-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatToolbarModule, MatBadgeModule, MatButtonModule, MatTooltipModule, RouterLink, IconComponent, MatMenuModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly analyst = analyst;
  readonly actions = inject(DashboardState).tasks;

  // Show the time immediately, then align updates with the start of each minute.
  readonly clock = toSignal(
    timer(60_000 - Date.now() % 60_000, 60_000).pipe(map(() => readLocalClock())),
    { initialValue: readLocalClock() }
  );
}

function readLocalClock() {
  // Omitting timeZone uses the device setting, including daylight saving changes.
  const formatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
  const zone = formatter.resolvedOptions().timeZone;
  const time = formatter.format(new Date());

  // Browsers report either Indian zone ID. Both use the dashboard label "Mumbai time".
  if (zone === 'Asia/Kolkata' || zone === 'Asia/Calcutta') {
    return { time, label: 'Mumbai time' };
  }

  const city = zone?.includes('/') && !zone.startsWith('Etc/')
    ? zone.split('/').at(-1)?.replaceAll('_', ' ')
    : undefined;
  return { time, label: city ? city + ' time' : 'Local time' };
}
