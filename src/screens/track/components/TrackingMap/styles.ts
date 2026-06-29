import { tv } from 'tailwind-variants';

export const trackingMapStyles = tv({
  slots: {
    container: 'absolute left-0 right-0 top-0 overflow-hidden',
    overlay: 'absolute inset-0 bg-cardTertinary/10',
    gradient: 'absolute inset-0',
    searching: 'absolute inset-0 items-center justify-center',
    searchingText: 'text-primary text-[10px] font-bold uppercase',
    recenterButton:
      'absolute bottom-24 right-5 z-20 h-11 w-11 items-center justify-center rounded-full border border-borderSecondary bg-cardBackground',
  },
});
