import { tv } from "tailwind-variants";

export const button = tv({
  base: "rounded-2xl w-full py-4 items-center justify-center",
  variants: {
    variant: {
      primary: "bg-primary",
      secondary: "bg-secondary border border-zinc-700",
    },
  },
});

export const buttonText = tv({
  base: "text-xl text-center font-semibold",
  variants: {
    variant: {
      primary: "text-textButton",
      secondary: "text-textSecondary",
    },
  },
});
