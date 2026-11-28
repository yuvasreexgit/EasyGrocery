export const colors = {
  bg: '#F6F3EC',
  card: '#FFFFFF',
  text: '#1C1917',
  subtle: '#6B645C',
  faint: '#A8A29E',
  primary: '#0B6E4F',
  primaryDark: '#064E3B',
  primarySoft: '#D1FAE5',
  primaryText: '#FFFFFF',
  accent: '#F59E0B',
  accentSoft: '#FEF3C7',
  border: '#E7E0D3',
  done: '#A8A29E',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  overlay: 'rgba(20, 16, 10, 0.45)',
};

export const gradients = {
  header: ['#0B6E4F', '#138A63', '#1FA374'] as const,
  warm: ['#F59E0B', '#F97316'] as const,
};

export const radius = { sm: 10, md: 16, lg: 22, xl: 28 };

/** Minimum touch size: bigger than Apple's 44pt, for older and first-time users. */
export const TOUCH = 56;

export const shadow = {
  shadowColor: '#3B2F1E',
  shadowOpacity: 0.08,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};
