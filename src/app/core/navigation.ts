export const destinations = {
  equities: 'Equities Sign-off',
  trial: 'Trial Balance Sign-off',
  levels: 'Levels Sign-off',
  'sign-offs': 'Sign-offs',
  flows: 'Data flows',
  monitoring: 'Monitoring',
  reports: 'Reports',
  reconciliation: 'Reconciliation',
  query: 'Query tool',
  analytics: 'Analytics',
  about: 'About this software',
  versions: 'Version history',
  legal: 'Legal information',
  terms: 'Terms of use',
  instructions: 'Features & instructions',
  releases: 'Release notes',
  roadmap: 'Roadmap',
  accessibility: 'Accessibility',
  faq: 'Frequently asked questions',
  lexicon: 'Lexicon',
  rulebook: 'Financial rulebook',
  support: 'Contact support'
};

export type Page = keyof typeof destinations;

export const footerGroups: { heading: string; links: Page[] }[] = [
  { heading: 'Site map', links: ['sign-offs', 'levels', 'flows', 'monitoring'] },
  { heading: 'Your tools', links: ['reports', 'reconciliation', 'analytics', 'query'] },
  { heading: 'Information', links: ['about', 'versions', 'legal', 'terms', 'instructions', 'releases', 'roadmap'] },
  { heading: 'Help', links: ['faq', 'lexicon', 'rulebook', 'support'] }
];
