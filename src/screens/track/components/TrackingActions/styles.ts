import { tv } from 'tailwind-variants';

export const trackingActionsStyles = tv({
  slots: {
    idleContainer: 'items-center justify-center',
    startButton:
      'h-[92px] w-[92px] items-center justify-center rounded-full bg-primary',
    startLabel: 'mt-2 text-[12px] font-bold text-textPrimary',
    container: 'mb-10 mt-0 flex-row items-start justify-center gap-8',
    primary:
      'h-[62px] w-[62px] items-center justify-center rounded-full bg-primary',
    label: 'mt-1.5 text-[11px] font-bold text-textPrimary text-center',
    finishGroup: 'h-[88px] items-center justify-start',
    primaryGroup: 'h-[88px] items-center justify-start',
  },
});
