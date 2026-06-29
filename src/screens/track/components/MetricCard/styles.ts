import { tv } from 'tailwind-variants';

export const metricCardStyles = tv({
  slots: {
    container: 'h-[64px] flex-1 items-center justify-center px-2 mt-1',
    label: 'text-textTertinary text-[9px] leading-[13px] font-bold uppercase',
    value: 'mt-1 text-textPrimary text-[22px] leading-7 font-bold',
    unit: 'text-textTertinary text-[9px] leading-[13px] font-medium',
  },
  variants: {
    divider: {
      true: { container: 'border-l border-borderSecondary' },
      false: {},
    },
  },
});
