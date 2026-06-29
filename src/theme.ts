const theme = {
  // Core Colors
  primary: "#3cc972",
  secondary: "#3E3C3D",

  // Backgrounds & Surfaces
  background: "#1f1d1e",

  // Texts
  textPrimary: "#FFFFFF",
  textSecondary: "#BFBEBE",
  textTertinary: "#8B8A8B",
  textButton: "#282627",
  textSuccess: "#3cc972",

  // States & Feedback
  success: "#2CA495",
  warning: "#FFF540",
  danger: "#FF000066",

  // Borders & Dividers
  borderPrimary: "#4BEF8C",
  borderSecondary: "#3A714D",

  // Input Background
  inputBackground: "#3E3C3D",

  // Card
  cardBackground: "#333132",
  cardForeground: "#3D3C3C",
  cardTertinary: "#2F3A31",

  // Icons
  iconPrimary: "#908F90",
  IconSecondary: "#4BEF8C",

  // Typography
  fontSizeSmall: "12px",
  fontSizeMedium: "14px",
  fontSizeLarge: "16px",
  fontSizeExtraLarge: "20px",
  fontWeightThin: 200,
  fontWeightRegular: 400,
  fontWeightBold: 700,

  // Spacing
  spacingXS: "4px",
  spacingSM: "8px",
  spacingMD: "16px",
  spacingLG: "24px",
  spacingXL: "32px",

  // Border Radius
  borderRadius: "12px",
};

/**
 * Helper: Extract only color-related keys for Tailwind
 */
export const themeColors = {
  // * Core Colors
  primary: theme.primary,
  secondary: theme.secondary,

  // * Backgrounds
  background: theme.background,

  // * Texts
  textPrimary: theme.textPrimary,
  textSecondary: theme.textSecondary,
  textTertinary: theme.textTertinary,
  textButton: theme.textButton,
  textSuccess: theme.textSuccess,

  // * States & Feedback
  success: theme.success,
  warning: theme.warning,
  danger: theme.danger,

  // * Borders
  border: theme.borderPrimary,
  divider: theme.borderSecondary,
  borderPrimary: theme.borderPrimary,
  borderSecondary: theme.borderSecondary,

  // Input
  inputBackground: theme.inputBackground,

  // Card
  cardBackground: theme.cardBackground,
  cardForeground: theme.cardForeground,
  cardTertinary: theme.cardTertinary,

  // Icons
  iconPrimary: theme.iconPrimary,
  IconSecondary: theme.IconSecondary,

  // Typography
  fontSizeSmall: theme.fontSizeSmall,
  fontSizeMedium: theme.fontSizeMedium,
  fontSizeLarge: theme.fontSizeLarge,
  fontSizeExtraLarge: theme.fontSizeExtraLarge,
  fontWeightThin: theme.fontWeightThin,
  fontWeightRegular: theme.fontWeightRegular,
  fontWeightBold: theme.fontWeightBold,

  // Spacing
  spacingXS: theme.spacingXS,
  spacingSM: theme.spacingSM,
  spacingMD: theme.spacingMD,
  spacingLG: theme.spacingLG,
  spacingXL: theme.spacingXL,

  // Border Radius
  borderRadius: theme.borderRadius,
};

export default theme;
