import { tv } from 'tailwind-variants';

export const distanceMetricStyles = tv({
  slots: {
    container: 'items-center mt-1',
    label: 'text-textTertinary text-[10px] mb-2 font-bold uppercase',
    valueRow: 'flex-row items-end justify-center',
    value:
      'text-textPrimary text-[84px] leading-[88px] font-bold',
    unit: 'mb-2 text-textTertinary text-[18px] leading-6 font-bold',
  },
});
