import { tv } from 'tailwind-variants';

export const trackingStyles = tv({
  slots: {
    screen: 'flex-1 bg-background',
    panel:
      'absolute bottom-0 left-0 right-0 overflow-hidden rounded-t-[32px] border-t border-borderSecondary bg-background px-5 pt-1',
    panelContent: 'flex-1 justify-between',
    errorText:
      'mb-2 text-center text-[12px] font-semibold text-textSecondary',
    handle: 'mx-auto mb-1 h-1 w-10 rounded-full bg-borderSecondary',
    panelHeader: 'flex-row items-center justify-between',
    panelTitle: 'text-[10px] font-bold text-textTertinary',
    statusPill: 'flex-row items-center gap-2 rounded-full bg-cardTertinary px-3 py-2',
    statusDot: 'h-2 w-2 rounded-full bg-primary',
    statusText: 'text-[9px] font-bold text-primary',
    metricsRow: 'mb-2 flex-row items-stretch',
  },
});
