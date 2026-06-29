import { StyleSheet } from 'react-native';
import { tv } from 'tailwind-variants';

import theme from '@/theme';

export const streakCard = tv({
  base: ['relative min-h-[188px]', 'bg-cardBackground border-secondary'],
});

export const streakContent = tv({
  base: 'relative p-5',
});

export const streakGlow = tv({
  base: 'absolute -right-10 -top-12 h-40 w-40 rounded-full bg-primary/20',
});

export const streakHeader = tv({
  base: 'flex-row items-start justify-between gap-4',
});

export const streakTitleRow = tv({
  base: 'flex-row items-center gap-3',
});

export const streakTitle = tv({
  base: 'text-textPrimary text-[24px] leading-[30px] font-bold',
});

export const streakDescription = tv({
  base: 'mt-1 text-textSecondary text-[14px] leading-[19px]',
});

export const streakDays = tv({
  base: 'mt-6 flex-row items-start justify-between',
});

export const streakDayColumn = tv({
  base: 'items-center gap-2.5',
});

export const streakDayCircle = tv({
  base: 'h-11 w-11 items-center justify-center rounded-[22px]',
  variants: {
    status: {
      completed: 'bg-primary',
      active: 'border-2 border-primary bg-cardBackground',
      pending: 'bg-cardForeground',
    },
  },
});

// NativeWind 4 can lose React Navigation context when conditional shadow classes
// change after an async render. Keep the dynamic shadow native and isolated here.
export const streakDayCircleStyles = StyleSheet.create({
  completed: {
    elevation: 8,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});

export const streakDayLabel = tv({
  base: 'text-textTertinary text-[13px] leading-4 font-medium',
  variants: {
    active: {
      true: 'text-textPrimary font-bold',
      false: '',
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const streakProgressWrapper = tv({
  base: 'h-[68px] w-[68px] items-center justify-center',
});

export const streakProgressText = tv({
  base: 'absolute text-textPrimary text-[15px] leading-5 font-bold',
});
