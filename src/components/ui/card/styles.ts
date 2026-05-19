import { tv } from 'tailwind-variants';

export const cardContainer = tv({
  base: [
    'w-full overflow-hidden border',
    'bg-[#18181B]',
    'border-[#2F2D2E]',
    'shadow-lg shadow-black/25',
  ],
  variants: {
    variant: {
      default: 'rounded-[34px]',
      elevated: 'rounded-[34px] bg-[#1D1C1F] border-[#3E3C3D]',
      success: 'rounded-[34px] bg-[#18181B] border-[#2F2D2E] shadow-[#3CC972]/15',
    },
    pressed: {
      true: 'opacity-90',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    pressed: false,
  },
});

export const cardContent = tv({
  base: 'p-6',
  variants: {
    spacing: {
      none: 'p-0',
      compact: 'p-5',
      comfortable: 'p-6',
      spacious: 'p-7',
    },
  },
  defaultVariants: {
    spacing: 'comfortable',
  },
});

export const cardHeader = tv({
  base: 'mb-5 gap-1',
  variants: {
    align: {
      left: 'items-start',
      center: 'items-center',
      right: 'items-end',
    },
  },
  defaultVariants: {
    align: 'left',
  },
});

export const cardTitle = tv({
  base: 'text-textPrimary text-[28px] leading-[34px] font-bold',
});

export const cardDescription = tv({
  base: 'text-textSecondary text-[15px] leading-5',
});

export const cardFooter = tv({
  base: 'mt-5 flex-row items-center gap-3',
  variants: {
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      between: 'justify-between',
      end: 'justify-end',
    },
  },
  defaultVariants: {
    justify: 'start',
  },
});
