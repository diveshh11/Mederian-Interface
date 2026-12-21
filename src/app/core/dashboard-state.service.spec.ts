import { DashboardState } from './dashboard-state.service';


describe('Dashboard preferences', () => {
  let saved: string | null;

  beforeEach(() => {
    saved = null;
    spyOn(Storage.prototype, 'getItem').and.callFake(() => saved);
    spyOn(Storage.prototype, 'setItem').and.callFake((key, value) => { saved = value; });
  });

  it('retains hidden cards across a reload and restores them in their original order', () => {
    const first = new DashboardState();
    const original = first.visible();
    first.toggleWidget('overview');
    const restored = new DashboardState();
    expect(restored.visible().some(w => w.id === 'overview')).toBeFalse();
    restored.toggleWidget('overview');
    expect(restored.visible()).toEqual(original);
  });

  it('orders urgent tasks first without changing the default order', () => {
    const state = new DashboardState();
    state.toggleUrgency();
    expect(state.tasks().map(t => t.id)).toEqual(['equities', 'levels', 'trial']);
    state.toggleUrgency();
    expect(state.tasks().map(t => t.id)).toEqual(['equities', 'trial', 'levels']);
  });

  it('uses defaults if saved settings are invalid', () => {
    saved = '{invalid';
    expect(new DashboardState().visible().length).toBe(4);
  });
});
