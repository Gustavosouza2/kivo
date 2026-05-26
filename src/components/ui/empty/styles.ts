import { tv } from 'tailwind-variants';

export const emptyContainer = tv({
  base: [
    'relative min-h-[174px] w-full overflow-hidden rounded-[28px] border',
    'px-4 py-4',
    'bg-cardBackground border-secondary',
    'shadow-lg shadow-primary/10',
  ],
});

export const emptyGlow = tv({
  base: 'absolute -right-12 -top-14 h-36 w-36 rounded-full bg-primary/12',
});

export const emptyHeader = tv({
  base: 'flex-row items-center justify-between gap-3',
});

export const emptyBadge = tv({
  base: 'flex-row items-center gap-1.5 rounded-full bg-cardTertinary px-2.5 py-1.5',
});

export const emptyBadgeText = tv({
  base: 'text-primary text-[10px] leading-3 font-bold uppercase',
});

export const emptyRouteCard = tv({
  base: 'mt-3 h-[52px] overflow-hidden rounded-[18px] border border-secondary/70 bg-background/45',
});

export const emptyContent = tv({
  base: 'mt-3',
});

export const emptyTitle = tv({
  base: 'text-textPrimary text-[18px] leading-[23px] font-bold',
});

export const emptyDescription = tv({
  base: 'mt-1 max-w-[280px] text-textSecondary text-[12px] leading-4',
});

export const emptyStats = tv({
  base: 'mt-3 flex-row items-stretch gap-2',
});

export const emptyStat = tv({
  base: 'flex-1 rounded-xl bg-background/55 px-2.5 py-2',
});

export const emptyStatLabel = tv({
  base: 'text-textTertinary text-[9px] leading-3 font-bold uppercase',
});

export const emptyStatValue = tv({
  base: 'mt-0.5 text-textSecondary text-[13px] leading-4 font-bold',
});

export const emptyAction = tv({
  base: 'mt-3 flex-row items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5',
});

export const emptyActionText = tv({
  base: 'text-center text-textButton text-[13px] leading-4 font-bold',
});
