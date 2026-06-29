import { tv } from 'tailwind-variants';

export const holdToFinishButtonStyles = tv({
  slots: {
    container: 'items-center',
    buttonFrame: 'relative h-[62px] w-[62px] items-center justify-center overflow-visible',
    progressRing: 'absolute left-0 top-0 z-10 h-[62px] w-[62px] items-center justify-center',
    button:
      'z-0 h-[62px] w-[62px] items-center justify-center rounded-full bg-cardForeground',
    burstParticle: 'absolute left-[27px] top-[27px] z-20 h-2 w-2 rounded-full bg-primary',
    label: 'mt-1.5 text-center text-[11px] font-bold text-textPrimary',
  },
});
