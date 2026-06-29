import { tv } from 'tailwind-variants';

export const trackingHeaderStyles = tv({
  slots: {
    container: 'absolute left-5 right-5 z-30 items-center justify-center gap-2',
    title: 'text-textButton text-[10px] font-bold uppercase',
    gpsPill:
      'h-8 flex-row items-center justify-center gap-2 rounded-full border border-borderSecondary bg-cardTertinary px-3',
    gpsDot: 'h-2 w-2 rounded-full bg-primary',
    gpsText: 'text-primary text-[10px] font-bold uppercase',
  },
});
