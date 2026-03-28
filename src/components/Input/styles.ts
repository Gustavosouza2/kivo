import { tv } from "tailwind-variants";

export const input = tv({
  base: "w-full px-4 py-4 rounded-2xl bg-inputBackground border border-transparent",
  variants: {
    type: {
      default: "border-transparent",
      password: "border-transparent",
      email: "border-transparent",
      error: "border-danger",
      focus: "border-border",
    },
  },
  defaultVariants: {
    type: "default",
  },
});

export const inputText = tv({
  base: "text-base text-textPrimary placeholder-textTertinary",
});

export const inputLabel = tv({
  base: "text-sm text-textSecondary mb-2 font-medium",
});

export const inputContainer = tv({
  base: "flex-row items-center w-full rounded-2xl bg-inputBackground border border-transparent",
  variants: {
    type: {
      default: "border-transparent",
      password: "border-transparent",
      email: "border-transparent",
      error: "border-danger",
      focus: "border-border",
    },
    withIcon: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    type: "default",
  },
});

export const inputField = tv({
  base: "flex-1 text-base text-textPrimary placeholder-textTertinary py-4 px-3 mb-1",
});

export const inputIcon = tv({
  base: "pl-4",
});

export const inputRightIcon = tv({
  base: "pr-4",
});
