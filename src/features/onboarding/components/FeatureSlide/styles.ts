import { tv } from "tailwind-variants";

export const featureSlideContainer = tv({
  base: "flex-col items-center gap-6 max-w-md",
});

export const featureSlideTitle = tv({
  base: "text-3xl text-textPrimary text-center mt-4 font-bold",
});

export const featureSlideDescription = tv({
  base: "text-textTertinary text-xl text-center font-sans",
});

export const featureSlideIconContainer = tv({
  base: "flex items-center justify-center rounded-full bg-primary w-32 h-32",
});
