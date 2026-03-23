export interface ThemeColors {
  // --- Typography ---
  fontFamily: string;
  fontSize: number;
  fontWeight: number;

  // --- Surface ---
  surfaceBg: string;
  surfaceBorder: string;
  pageBg: string;

  // --- Content area ---
  contentBg: string;

  // --- Fill ---
  fillColor: string;
  fillColorLight: string;

  // --- Border ---
  borderColor: string;
  borderColorLight: string;

  // --- Text ---
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textPlaceholder: string;
  textDisabled: string;

  // --- Scrollbar (same values used in scrollbar CSS) ---
  scrollTrackBg: string;
  scrollTrackHoverBg: string;
  scrollThumbBg: string;
  scrollBtnBg: string;
  scrollBtnColor: string;

  // --- Button ---
  btnBg: string;
  btnHoverBg: string;
  btnActiveBg: string;
  btnPushedBg: string;
  btnColor: string;
  btnHoverColor: string;
  btnActiveColor: string;
  btnBorderColor: string;
  btnHoverBorderColor: string;

  // --- Button variants (semantic colors) ---
  btnPrimaryBg: string;
  btnPrimaryHoverBg: string;
  btnPrimaryColor: string;
  btnSuccessBg: string;
  btnSuccessHoverBg: string;
  btnSuccessColor: string;
  btnDangerBg: string;
  btnDangerHoverBg: string;
  btnDangerColor: string;
  btnWarningBg: string;
  btnWarningHoverBg: string;
  btnWarningColor: string;
  btnInfoBg: string;
  btnInfoHoverBg: string;
  btnInfoColor: string;

  // --- Hint ---
  hintBg: string;
  hintBorderColor: string;
  hintTextColor: string;

  // --- States ---
  disabledOpacity: number;
}

const themes: Record<string, Record<string, ThemeColors>> = {
  // =====================
  // Default theme — based on Element Plus palette
  // =====================
  default: {
    light: {
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      fontSize: 13,
      fontWeight: 400,
      surfaceBg: '#ffffff',
      surfaceBorder: '#dcdfe6',
      pageBg: '#f2f3f5',
      contentBg: '#ffffff',
      fillColor: '#f0f2f5',
      fillColorLight: '#f5f7fa',
      borderColor: '#dcdfe6',
      borderColorLight: '#e4e7ed',
      textPrimary: '#303133',
      textSecondary: '#606266',
      textMuted: '#909399',
      textPlaceholder: '#a8abb2',
      textDisabled: '#c0c4cc',
      scrollTrackBg: '#f0f2f5',
      scrollTrackHoverBg: '#e4e7ed',
      scrollThumbBg: '#c0c4cc',
      scrollBtnBg: '#f0f2f5',
      scrollBtnColor: '#606266',
      btnBg: '#ffffff',
      btnHoverBg: '#ecf5ff',
      btnActiveBg: '#ecf5ff',
      btnPushedBg: '#ecf5ff',
      btnColor: '#606266',
      btnHoverColor: '#409eff',
      btnActiveColor: '#337ecc',
      btnBorderColor: '#dcdfe6',
      btnHoverBorderColor: '#c6e2ff',
      btnPrimaryBg: '#409eff',
      btnPrimaryHoverBg: '#79bbff',
      btnPrimaryColor: '#ffffff',
      btnSuccessBg: '#67c23a',
      btnSuccessHoverBg: '#95d475',
      btnSuccessColor: '#ffffff',
      btnDangerBg: '#f56c6c',
      btnDangerHoverBg: '#f89898',
      btnDangerColor: '#ffffff',
      btnWarningBg: '#e6a23c',
      btnWarningHoverBg: '#eebe77',
      btnWarningColor: '#ffffff',
      btnInfoBg: '#909399',
      btnInfoHoverBg: '#b1b3b8',
      btnInfoColor: '#ffffff',
      hintBg: '#ffffff',
      hintBorderColor: '#dcdfe6',
      hintTextColor: '#303133',
      disabledOpacity: 0.4,
    },
    dark: {
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      fontSize: 13,
      fontWeight: 400,
      surfaceBg: '#141414',
      surfaceBorder: '#4c4d4f',
      pageBg: '#0a0a0a',
      contentBg: '#1d1d1d',
      fillColor: '#303030',
      fillColorLight: '#262727',
      borderColor: '#4c4d4f',
      borderColorLight: '#414243',
      textPrimary: '#e5eaf3',
      textSecondary: '#cfd3dc',
      textMuted: '#a3a6ad',
      textPlaceholder: '#8d9095',
      textDisabled: '#6c6e72',
      scrollTrackBg: '#1d1d1d',
      scrollTrackHoverBg: '#262727',
      scrollThumbBg: '#4c4d4f',
      scrollBtnBg: '#303030',
      scrollBtnColor: '#cfd3dc',
      btnBg: '#1d1d1d',
      btnHoverBg: '#213d5b',
      btnActiveBg: '#213d5b',
      btnPushedBg: '#213d5b',
      btnColor: '#e5eaf3',
      btnHoverColor: '#409eff',
      btnActiveColor: '#66b1ff',
      btnBorderColor: '#4c4d4f',
      btnHoverBorderColor: '#213d5b',
      btnPrimaryBg: '#409eff',
      btnPrimaryHoverBg: '#3375b9',
      btnPrimaryColor: '#ffffff',
      btnSuccessBg: '#67c23a',
      btnSuccessHoverBg: '#4e8e2f',
      btnSuccessColor: '#ffffff',
      btnDangerBg: '#f56c6c',
      btnDangerHoverBg: '#b25252',
      btnDangerColor: '#ffffff',
      btnWarningBg: '#e6a23c',
      btnWarningHoverBg: '#a77730',
      btnWarningColor: '#ffffff',
      btnInfoBg: '#909399',
      btnInfoHoverBg: '#6b6d71',
      btnInfoColor: '#ffffff',
      hintBg: '#303030',
      hintBorderColor: '#4c4d4f',
      hintTextColor: '#e5eaf3',
      disabledOpacity: 0.4,
    },
  },
  // =====================
  // Win95 theme
  // =====================
  win95: {
    light: {
      fontFamily: "'MS Sans Serif', 'Microsoft Sans Serif', Tahoma, Arial, sans-serif",
      fontSize: 13,
      fontWeight: 400,
      surfaceBg: '#c0c0c0',
      surfaceBorder: '#808080',
      pageBg: '#c0c0c0',
      contentBg: '#ffffff',
      fillColor: '#c0c0c0',
      fillColorLight: '#d4d0c8',
      borderColor: '#808080',
      borderColorLight: '#a0a0a0',
      textPrimary: '#000000',
      textSecondary: '#333333',
      textMuted: '#808080',
      textPlaceholder: '#808080',
      textDisabled: '#a0a0a0',
      scrollTrackBg: '#c0c0c0',
      scrollTrackHoverBg: '#c0c0c0',
      scrollThumbBg: '#c0c0c0',
      scrollBtnBg: '#c0c0c0',
      scrollBtnColor: '#000',
      btnBg: '#c0c0c0',
      btnHoverBg: '#d0d0d0',
      btnActiveBg: '#a0a0a0',
      btnPushedBg: '#b0b0b0',
      btnColor: '#000000',
      btnHoverColor: '#000080',
      btnActiveColor: '#000060',
      btnBorderColor: '#808080',
      btnHoverBorderColor: '#000080',
      btnPrimaryBg: '#000080',
      btnPrimaryHoverBg: '#0000a0',
      btnPrimaryColor: '#ffffff',
      btnSuccessBg: '#008000',
      btnSuccessHoverBg: '#00a000',
      btnSuccessColor: '#ffffff',
      btnDangerBg: '#c00000',
      btnDangerHoverBg: '#e00000',
      btnDangerColor: '#ffffff',
      btnWarningBg: '#c0c000',
      btnWarningHoverBg: '#e0e000',
      btnWarningColor: '#ffffff',
      btnInfoBg: '#008080',
      btnInfoHoverBg: '#00a0a0',
      btnInfoColor: '#ffffff',
      hintBg: '#ffffcc',
      hintBorderColor: '#808080',
      hintTextColor: '#000000',
      disabledOpacity: 0.5,
    },
    dark: {
      fontFamily: "'MS Sans Serif', 'Microsoft Sans Serif', Tahoma, Arial, sans-serif",
      fontSize: 13,
      fontWeight: 400,
      surfaceBg: '#404040',
      surfaceBorder: '#333333',
      pageBg: '#2a2a2a',
      contentBg: '#4a4a4a',
      fillColor: '#505050',
      fillColorLight: '#484848',
      borderColor: '#333333',
      borderColorLight: '#444444',
      textPrimary: '#dddddd',
      textSecondary: '#aaaaaa',
      textMuted: '#777777',
      textPlaceholder: '#777777',
      textDisabled: '#666666',
      scrollTrackBg: '#404040',
      scrollTrackHoverBg: '#404040',
      scrollThumbBg: '#585858',
      scrollBtnBg: '#585858',
      scrollBtnColor: '#ddd',
      btnBg: '#585858',
      btnHoverBg: '#666666',
      btnActiveBg: '#484848',
      btnPushedBg: '#505050',
      btnColor: '#dddddd',
      btnHoverColor: '#6688cc',
      btnActiveColor: '#8899dd',
      btnBorderColor: '#444444',
      btnHoverBorderColor: '#4444aa',
      btnPrimaryBg: '#4444aa',
      btnPrimaryHoverBg: '#5555cc',
      btnPrimaryColor: '#ffffff',
      btnSuccessBg: '#44aa44',
      btnSuccessHoverBg: '#55cc55',
      btnSuccessColor: '#ffffff',
      btnDangerBg: '#cc4444',
      btnDangerHoverBg: '#dd5555',
      btnDangerColor: '#ffffff',
      btnWarningBg: '#aaaa44',
      btnWarningHoverBg: '#cccc55',
      btnWarningColor: '#ffffff',
      btnInfoBg: '#44aaaa',
      btnInfoHoverBg: '#55cccc',
      btnInfoColor: '#ffffff',
      hintBg: '#4a4a4a',
      hintBorderColor: '#666666',
      hintTextColor: '#dddddd',
      disabledOpacity: 0.5,
    },
  },
  // =====================
  // Colorful theme
  // =====================
  colorful: {
    light: {
      fontFamily: "'Inter', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      fontSize: 13,
      fontWeight: 600,
      surfaceBg: '#fef9c3',
      surfaceBorder: '#fb923c',
      pageBg: '#fffbeb',
      contentBg: '#fef9c3',
      fillColor: '#fef08a',
      fillColorLight: '#fef9c3',
      borderColor: '#fb923c',
      borderColorLight: '#fdba74',
      textPrimary: '#1c1917',
      textSecondary: '#44403c',
      textMuted: '#a8a29e',
      textPlaceholder: '#a8a29e',
      textDisabled: '#d6d3d1',
      scrollTrackBg: '#fef9c3',
      scrollTrackHoverBg: '#fef08a',
      scrollThumbBg: '#f97316',
      scrollBtnBg: '#e0f2fe',
      scrollBtnColor: '#0284c7',
      btnBg: '#fb923c',
      btnHoverBg: '#f97316',
      btnActiveBg: '#ea580c',
      btnPushedBg: '#c2410c',
      btnColor: '#ffffff',
      btnHoverColor: '#ffffff',
      btnActiveColor: '#ffffff',
      btnBorderColor: '#ea580c',
      btnHoverBorderColor: '#f97316',
      btnPrimaryBg: '#6366f1',
      btnPrimaryHoverBg: '#4f46e5',
      btnPrimaryColor: '#ffffff',
      btnSuccessBg: '#22c55e',
      btnSuccessHoverBg: '#16a34a',
      btnSuccessColor: '#ffffff',
      btnDangerBg: '#ef4444',
      btnDangerHoverBg: '#dc2626',
      btnDangerColor: '#ffffff',
      btnWarningBg: '#fbbf24',
      btnWarningHoverBg: '#f59e0b',
      btnWarningColor: '#ffffff',
      btnInfoBg: '#06b6d4',
      btnInfoHoverBg: '#0891b2',
      btnInfoColor: '#ffffff',
      hintBg: '#fef9c3',
      hintBorderColor: '#fb923c',
      hintTextColor: '#1c1917',
      disabledOpacity: 0.4,
    },
    dark: {
      fontFamily: "'Inter', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      fontSize: 13,
      fontWeight: 600,
      surfaceBg: '#422006',
      surfaceBorder: '#c2410c',
      pageBg: '#1c0a00',
      contentBg: '#4a2608',
      fillColor: '#5c3010',
      fillColorLight: '#4a2608',
      borderColor: '#c2410c',
      borderColorLight: '#9a3412',
      textPrimary: '#fef3c7',
      textSecondary: '#d6d3d1',
      textMuted: '#78716c',
      textPlaceholder: '#78716c',
      textDisabled: '#57534e',
      scrollTrackBg: '#422006',
      scrollTrackHoverBg: '#4a2608',
      scrollThumbBg: '#f97316',
      scrollBtnBg: '#0c4a6e',
      scrollBtnColor: '#7dd3fc',
      btnBg: '#c2410c',
      btnHoverBg: '#ea580c',
      btnActiveBg: '#9a3412',
      btnPushedBg: '#7c2d12',
      btnColor: '#fef3c7',
      btnHoverColor: '#fef3c7',
      btnActiveColor: '#fef3c7',
      btnBorderColor: '#f97316',
      btnHoverBorderColor: '#ea580c',
      btnPrimaryBg: '#818cf8',
      btnPrimaryHoverBg: '#6366f1',
      btnPrimaryColor: '#ffffff',
      btnSuccessBg: '#4ade80',
      btnSuccessHoverBg: '#22c55e',
      btnSuccessColor: '#ffffff',
      btnDangerBg: '#f87171',
      btnDangerHoverBg: '#ef4444',
      btnDangerColor: '#ffffff',
      btnWarningBg: '#fde68a',
      btnWarningHoverBg: '#fbbf24',
      btnWarningColor: '#ffffff',
      btnInfoBg: '#22d3ee',
      btnInfoHoverBg: '#06b6d4',
      btnInfoColor: '#ffffff',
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
