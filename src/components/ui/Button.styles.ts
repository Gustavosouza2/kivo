import { tv } from 'tailwind-variants';

export const button = tv({
  base: 'rounded-2xl w-full py-4 items-center justify-center flex-row gap-3',
  variants: {
    variant: {
      primary: 'bg-primary',
      secondary: 'bg-secondary border border-zinc-700',
      google: 'bg-secondary border border-zinc-700',
    },
    disabled: {
      true: 'opacity-50',
      false: '',
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

export const buttonText = tv({
  base: 'text-xl text-center font-bold',
  variants: {
    variant: {
      primary: 'text-textButton',
      secondary: 'text-textSecondary',
      google: 'text-textPrimary',
    },
    disabled: {
      true: '',
      false: '',
    },
  },
  defaultVariants: {
    disabled: false,
  },
});
