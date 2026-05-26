import { tv } from "tailwind-variants";

export const homeScreen = tv({
  base: "flex-1 bg-background",
});

export const homeScrollContent = tv({
  base: "gap-6 px-5 pb-32 pt-5",
});

export const homeHeader = tv({
  base: "flex-row items-center justify-between",
});

export const homeUserSummary = tv({
  base: "min-w-0 flex-1 flex-row items-center gap-4 pr-4",
});

export const homeAvatar = tv({
  base: "h-14 w-14 flex-shrink-0 rounded-full border border-secondary bg-cardBackground",
});

export const homeUserText = tv({
  base: "min-w-0 flex-1",
});

export const homeGreeting = tv({
  base: "text-textTertinary text-[12px] font-bold uppercase tracking-[1.2px]",
});

export const homeUserName = tv({
  base: "mt-0.5 text-textPrimary text-[22px] leading-[28px] font-bold",
});

export const homeNotificationButton = tv({
  base: "h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-secondary/70",
});

export const homeSectionHeader = tv({
  base: "flex-row items-center justify-between",
});

export const homeSectionTitle = tv({
  base: "text-textPrimary text-[22px] leading-7 font-bold",
});
