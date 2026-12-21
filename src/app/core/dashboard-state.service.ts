import { computed, Injectable, signal } from '@angular/core';
import { actions, widgets, WidgetId } from './finance.mock';

interface Preferences {
  urgentFirst: boolean;
  hidden: WidgetId[];
}

const key = 'finance-vision.view.v1';

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (Array.isArray(saved?.hidden)) {
      return {
        urgentFirst: saved.urgentFirst === true,
        // Ignore saved IDs for widgets that have since been removed.
        hidden: widgets.filter(item => saved.hidden.includes(item.id)).map(item => item.id)
      };
    }
  } catch {
    // Corrupt or unavailable browser storage should not block rendering.
  }
  return { urgentFirst: false, hidden: [] };
}

@Injectable({ providedIn: 'root' })
export class DashboardState {
  private readonly preferences = signal(readPreferences());
  readonly urgentFirst = computed(() => this.preferences().urgentFirst);
  readonly visible = computed(() => widgets.filter(w => !this.preferences().hidden.includes(w.id)));
  readonly tasks = computed(() => this.urgentFirst()
    ? [...actions].sort((a, b) => Number(b.urgent) - Number(a.urgent))
    : actions);

  toggleUrgency(): void {
    this.save({ ...this.preferences(), urgentFirst: !this.urgentFirst() });
  }

  toggleWidget(id: WidgetId): void {
    const { hidden, urgentFirst } = this.preferences();
    this.save({
      urgentFirst,
      hidden: hidden.includes(id) ? hidden.filter(value => value !== id) : [...hidden, id]
    });
  }

  private save(value: Preferences): void {
    this.preferences.set(value);
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Settings still work in memory when storage is disabled.
    }
  }
}
