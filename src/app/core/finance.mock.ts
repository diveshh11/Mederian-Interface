export const analyst = {
  name: 'Local-Financial-Analyst-alias-SMS',
  initial: 'P',
  role: 'Financial analyst'
};

export const summaryData = {
  equities: { done: 9, pending: 1 },
  creditRisk: { done: 10, pending: 0 },
  trial: { done: 3, pending: 2 },
  levels: { done: 7, ready: 1, medium: 1, low: 1 },
  final: { done: 0, pending: 1 },
  fixes: { affected: 7, total: 50 },
  controls: { affected: 22, total: 25 }
};

export interface SignoffAction {
  id: string;
  label: string;
  count: number;
  urgent: boolean;
}

export const widgets = [
  { id: 'overview', title: 'Sign-offs overview', icon: 'account_tree' },
  { id: 'levels', title: 'Levels Sign-off', icon: 'bar_chart' },
  { id: 'fixes', title: 'SMART Fixes overview', icon: 'build' },
  { id: 'controls', title: 'Controls overview', icon: 'verified_user' }
] as const;

export type WidgetId = typeof widgets[number]['id'];

export const signoffs = [
  { id: 'equities', label: 'Equities', date: new Date(2026, 9, 11), milestone: 'Review equities', urgent: true },
  { id: 'creditRisk', label: 'Credit Risk', date: new Date(2026, 9, 12), milestone: 'Confirm credit risk' },
  { id: 'trial', label: 'Trial Balance', date: new Date(2026, 9, 13), milestone: 'Reconcile trial balance', urgent: false },
  { id: 'levels', label: 'Levels', date: new Date(2026, 9, 14), milestone: 'Review levels', urgent: true },
  { id: 'final', label: 'Final Sign-off', date: new Date(2026, 9, 15), milestone: 'Final sign-off' }
] as const;

export const milestones: Record<string, Record<number, string>> = {
  '2026-9': { 18: 'Review opening balances', 30: 'Confirm reporting scope' },
  '2026-10': {
    1: 'Open closing period', 4: 'Check source files', 10: 'Validate positions',
    16: 'Submit adjustments', 26: 'Complete controls'
  },
  '2026-11': { 3: 'Publish closing report', 16: 'Review actions', 27: 'Validate controls' }
};
