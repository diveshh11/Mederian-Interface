export const analyst = {
  name: 'Local-Financial-Analyst-alias-SMS',
  initial: 'P',
  role: 'Financial analyst'
};

export const actions = [
  { id: 'equities', label: 'Equities', count: 1, urgent: true },
  { id: 'trial', label: 'Trial Balance', count: 2, urgent: false },
  { id: 'levels', label: 'Levels', count: 3, urgent: true }
] as const;

export type SignoffAction = typeof actions[number];

export const widgets = [
  { id: 'overview', title: 'Sign-offs overview', icon: 'workflow' },
  { id: 'levels', title: 'Levels Sign-off', icon: 'levels' },
  { id: 'fixes', title: 'SMART Fixes overview', icon: 'tools' },
  { id: 'controls', title: 'Controls overview', icon: 'shield' }
] as const;

export type WidgetId = typeof widgets[number]['id'];

export const quality = [
  { label: 'Done', count: 7, color: '#c9e1d9' },
  { label: 'High quality & ready', count: 1, color: '#91c3ae' },
  { label: 'Medium quality', count: 1, color: '#368369' },
  { label: 'Low quality / incomplete', count: 1, color: '#202c2a' }
];

export const ratios = {
  fixes: { percent: 14, label: 'SMART Fixes ratio' },
  controls: { percent: 88, label: 'Failing controls ratio' }
};

export const milestones: Record<string, Record<number, string>> = {
  '2026-9': { 18: 'Review opening balances', 30: 'Confirm reporting scope' },
  '2026-10': {
    1: 'Open closing period', 4: 'Check source files', 10: 'Validate positions',
    11: 'Review equities', 12: 'Confirm credit risk', 14: 'Reconcile trial balance',
    15: 'Review exceptions', 16: 'Submit adjustments', 24: 'Review levels',
    26: 'Complete controls', 30: 'Final sign-off'
  },
  '2026-11': { 3: 'Publish closing report', 16: 'Review actions', 27: 'Validate controls' }
};

export const stages = [
  { label: 'Equities', progress: 100, x: 48, y: 148 },
  { label: 'Credit Risk', progress: 100, x: 132, y: 148 },
  { label: 'Trial Balance', progress: 60, x: 216, y: 148 },
  { label: 'Levels', progress: 70, x: 302, y: 71 },
  { label: 'Final Sign-off', progress: 0, x: 412, y: 148 }
];
