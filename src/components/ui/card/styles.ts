import { StyleSheet } from 'react-native';
import { tv } from 'tailwind-variants';

import theme from '@/theme';

export const cardContainer = tv({
  base: ['w-full overflow-hidden border', 'bg-cardBackground', 'border-secondary'],
  variants: {
    variant: {
      default: 'rounded-[34px]',
      elevated: 'rounded-[34px] bg-cardForeground border-secondary',
      success: 'rounded-[34px] bg-cardBackground border-secondary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const cardNativeStyles = StyleSheet.create({
  default: {
    elevation: 8,
    shadowColor: theme.textButton,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  elevated: {
    elevation: 12,
    shadowColor: theme.textButton,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
  },
  success: {
    elevation: 9,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
});

export const cardContent = tv({
  base: 'p-6',
  variants: {
    spacing: {
      none: 'p-0',
      compact: 'p-5',
      comfortable: 'p-6',
      spacious: 'p-7',
    },
  },
  defaultVariants: {
    spacing: 'comfortable',
  },
});

export const cardHeader = tv({
  base: 'mb-5 gap-1',
  variants: {
    align: {
      left: 'items-start',
      center: 'items-center',
      right: 'items-end',
    },
  },
  defaultVariants: {
    align: 'left',
  },
});

export const cardTitle = tv({
  base: 'text-textPrimary text-[28px] leading-[34px] font-bold',
});

export const cardDescription = tv({
  base: 'text-textSecondary text-[15px] leading-5',
});

export const cardFooter = tv({
  base: 'mt-5 flex-row items-center gap-3',
  variants: {
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      between: 'justify-between',
      end: 'justify-end',
    },
  },
  defaultVariants: {
    justify: 'start',
  },
});
