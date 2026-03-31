import { tv } from "tailwind-variants";

export const inputContainer = tv({
  base: "flex-row items-center w-full h-14 rounded-2xl bg-inputBackground border border-transparent",
  variants: {
    type: {
      default: "border-transparent",
      error: "border-danger",
      focus: "border-border",
    },
  },
  defaultVariants: {
    type: "default",
  },
});

export const inputField = tv({
  base: "flex-1 h-14 text-base text-textPrimary px-3",
});

export const inputLabel = tv({
  base: "text-sm text-textSecondary mb-2 font-medium",
});

export const inputIcon = tv({
  base: "pl-4",
});

export const inputRightIcon = tv({
  base: "pr-4",
});
