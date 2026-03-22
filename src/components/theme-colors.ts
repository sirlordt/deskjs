export interface ThemeColors {
  // --- Surface (component backgrounds) ---
  surfaceBg: string;
  surfaceBorder: string;

  // --- Content area ---
  contentBg: string;

  // --- Text ---
  textPrimary: string;
  textSecondary: string;
  textMuted: string;

  // --- Scrollbar (same values used in scrollbar CSS) ---
  scrollTrackBg: string;
  scrollTrackHoverBg: string;
  scrollThumbBg: string;
  scrollBtnBg: string;
  scrollBtnColor: string;

  // --- Hint ---
  hintBg: string;
  hintBorderColor: string;
  hintTextColor: string;

  // --- States ---
  disabledOpacity: number;
}

const themes: Record<string, Record<string, ThemeColors>> = {
  default: {
    light: {
      surfaceBg: '#f0f0f0',
      surfaceBorder: '#c0c0c0',
      contentBg: '#e8e8e8',
      textPrimary: '#1a1a1a',
      textSecondary: '#555555',
      textMuted: '#909090',
      scrollTrackBg: '#e8e8e8',
      scrollTrackHoverBg: '#d8d8d8',
      scrollThumbBg: '#a0a0a0',
      scrollBtnBg: '#e0e0e0',
      scrollBtnColor: '#555',
      hintBg: '#fffde7',
      hintBorderColor: '#c0c0c0',
      hintTextColor: '#1a1a1a',
      disabledOpacity: 0.4,
    },
    dark: {
      surfaceBg: '#2a2a2a',
      surfaceBorder: '#555555',
      contentBg: '#333333',
      textPrimary: '#e0e0e0',
      textSecondary: '#cccccc',
      textMuted: '#888888',
      scrollTrackBg: '#2a2a2a',
      scrollTrackHoverBg: '#383838',
      scrollThumbBg: '#666',
      scrollBtnBg: '#333',
      scrollBtnColor: '#ccc',
      hintBg: '#3a3a3a',
      hintBorderColor: '#555555',
      hintTextColor: '#e0e0e0',
      disabledOpacity: 0.4,
    },
  },
  win95: {
    light: {
      surfaceBg: '#c0c0c0',
      surfaceBorder: '#808080',
      contentBg: '#e0e0e0',
      textPrimary: '#000000',
      textSecondary: '#333333',
      textMuted: '#808080',
      scrollTrackBg: '#c0c0c0',
      scrollTrackHoverBg: '#c0c0c0',
      scrollThumbBg: '#c0c0c0',
      scrollBtnBg: '#c0c0c0',
      scrollBtnColor: '#000',
      hintBg: '#ffffcc',
      hintBorderColor: '#808080',
      hintTextColor: '#000000',
      disabledOpacity: 0.5,
    },
    dark: {
      surfaceBg: '#404040',
      surfaceBorder: '#333333',
      contentBg: '#4a4a4a',
      textPrimary: '#dddddd',
      textSecondary: '#aaaaaa',
      textMuted: '#777777',
      scrollTrackBg: '#404040',
      scrollTrackHoverBg: '#404040',
      scrollThumbBg: '#585858',
      scrollBtnBg: '#585858',
      scrollBtnColor: '#ddd',
      hintBg: '#4a4a4a',
      hintBorderColor: '#666666',
      hintTextColor: '#dddddd',
      disabledOpacity: 0.5,
    },
  },
  colorful: {
    light: {
      surfaceBg: '#fef9c3',
      surfaceBorder: '#fb923c',
      contentBg: '#fef9c3',
      textPrimary: '#1c1917',
      textSecondary: '#44403c',
      textMuted: '#a8a29e',
      scrollTrackBg: '#fef9c3',
      scrollTrackHoverBg: '#fef08a',
      scrollThumbBg: '#f97316',
      scrollBtnBg: '#e0f2fe',
      scrollBtnColor: '#0284c7',
      hintBg: '#fef9c3',
      hintBorderColor: '#fb923c',
      hintTextColor: '#1c1917',
      disabledOpacity: 0.4,
    },
    dark: {
      surfaceBg: '#422006',
      surfaceBorder: '#c2410c',
      contentBg: '#4a2608',
      textPrimary: '#fef3c7',
      textSecondary: '#d6d3d1',
      textMuted: '#78716c',
      scrollTrackBg: '#422006',
      scrollTrackHoverBg: '#4a2608',
      scrollThumbBg: '#f97316',
      scrollBtnBg: '#0c4a6e',
      scrollBtnColor: '#7dd3fc',
      hintBg: '#4a2608',
      hintBorderColor: '#c2410c',
      hintTextColor: '#fef3c7',
      disabledOpacity: 0.4,
    },
  },
};

export function getThemeColors(theme: string, scheme: string): ThemeColors {
  const t = themes[theme] ?? themes['default'];
  return t[scheme] ?? t['light'];
}
