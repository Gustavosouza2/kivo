import { tv } from 'tailwind-variants';

export const streakCard = tv({
  base: [
    'relative min-h-[188px]',
    'bg-cardBackground border-secondary',
    'shadow-lg shadow-primary/20',
  ],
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
  base: 'h-11 w-11 items-center justify-center rounded-full',
  variants: {
    status: {
      completed: 'bg-primary shadow-md shadow-primary/35',
      active: 'border-2 border-primary bg-cardBackground',
      pending: 'bg-secondary/60',
    },
  },
  defaultVariants: {
    status: 'pending',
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
