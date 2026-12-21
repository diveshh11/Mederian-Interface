import { moveItemInArray } from '@angular/cdk/drag-drop';
﻿import { computed, Injectable, signal } from '@angular/core';
import { actions, widgets, WidgetId } from './finance.mock';

interface Preferences {
  urgentFirst: boolean;
  hidden: WidgetId[];
  order: WidgetId[];
}

const defaults = widgets.map(w => w.id);
const key = 'finance-vision.view.v1';

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (Array.isArray(saved?.hidden)) {
      const known = new Set<WidgetId>(defaults);
      const order = Array.isArray(saved.order)
        ? saved.order.filter((id: WidgetId) => known.has(id)) : [];
      return {
        order: [...new Set<WidgetId>([...order, ...defaults])],
        urgentFirst: saved.urgentFirst === true,
        // Ignore saved IDs for widgets that have since been removed.
        hidden: widgets.filter(item => saved.hidden.includes(item.id)).map(item => item.id)
      };
    }
  } catch {
    // Corrupt or unavailable browser storage should not block rendering.
  }
  return { urgentFirst: false, hidden: [], order: defaults };
}

@Injectable({ providedIn: 'root' })
export class DashboardState {
  private readonly preferences = signal(readPreferences());
  readonly urgentFirst = computed(() => this.preferences().urgentFirst);
  readonly visible = computed(() => {
    const { order, hidden } = this.preferences();
    return order.filter(id => !hidden.includes(id)).map(id => widgets.find(w => w.id === id)!);
  });
  readonly tasks = computed(() => this.urgentFirst()
    ? [...actions].sort((a, b) => Number(b.urgent) - Number(a.urgent))
    : actions);

  toggleUrgency(): void {
    this.save({ ...this.preferences(), urgentFirst: !this.urgentFirst() });
  }

  toggleWidget(id: WidgetId): void {
    const { hidden } = this.preferences();
    this.save({
      ...this.preferences(),
      hidden: hidden.includes(id) ? hidden.filter(value => value !== id) : [...hidden, id]
    });
  }

  moveWidget(from: number, to: number): void {
    const ids = this.visible().map(w => w.id);
    if (from === to || to < 0 || to >= ids.length) return;
    moveItemInArray(ids, from, to);
    const prefs = this.preferences();
    // Keep hidden cards in their saved slots.
    let index = 0;
    const order = prefs.order.map(id => prefs.hidden.includes(id) ? id : ids[index++]);
    this.save({ ...prefs, order });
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
