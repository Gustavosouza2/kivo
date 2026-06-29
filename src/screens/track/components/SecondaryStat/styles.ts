import { tv } from 'tailwind-variants';

export const secondaryStatStyles = tv({
  slots: {
    container: 'h-11 min-w-0 flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-cardForeground px-2',
    iconCircle: 'h-7 w-7 items-center justify-center rounded-full bg-background',
    label: 'shrink text-textSecondary text-[10px] leading-4 font-semibold',
  },
});
