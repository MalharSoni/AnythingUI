/**
 * Color Palette
 * Update these colors based on your design system
 */

export const colors = {
  // Primary Brand Colors
  primary: '#007AFF',
  primaryLight: '#4DA8FF',
  primaryDark: '#0055B3',

  // Secondary Colors
  secondary: '#5856D6',
  secondaryLight: '#8A89E8',
  secondaryDark: '#3C3B9F',

  // Accent Colors
  accent: '#FF9500',

  // Semantic Colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#007AFF',

  // Neutral Colors
  background: '#FFFFFF',
  surface: '#F2F2F7',
  surfaceDark: '#E5E5EA',

  // Text Colors
  text: {
    primary: '#000000',
    secondary: 'rgba(0, 0, 0, 0.6)',
    disabled: 'rgba(0, 0, 0, 0.38)',
    inverse: '#FFFFFF',
  },

  // Border Colors
  border: {
    light: '#E5E5EA',
    medium: '#C7C7CC',
    dark: '#8E8E93',
  },

  // Dark Theme (optional)
  dark: {
    background: '#000000',
    surface: '#1C1C1E',
    surfaceLight: '#2C2C2E',
    text: {
      primary: '#FFFFFF',
      secondary: 'rgba(255, 255, 255, 0.6)',
      disabled: 'rgba(255, 255, 255, 0.38)',
    },
  },

  // Opacity values
  opacity: {
    high: 0.87,
    medium: 0.6,
    disabled: 0.38,
    divider: 0.12,
  },
};

export type Colors = typeof colors;
