import { tv } from "tailwind-variants";

export const activityCard = tv({
  base: [
    "min-h-[248px]",
    "bg-cardBackground border-secondary",
    "shadow-lg shadow-black/25",
  ],
});

export const activityContent = tv({
  base: "p-5",
});

export const activityMapGlow = tv({
  base: "absolute left-28 -top-20 h-36 w-36 rotate-45 rounded-[24px] border-2 border-primary/60 bg-primary/5 shadow-md shadow-primary/30",
});

export const activityMetaRow = tv({
  base: "mt-12 flex-row items-start justify-between gap-3",
});

export const activityInfo = tv({
  base: "min-w-0 flex-1",
});

export const activityType = tv({
  base: "text-primary text-[11px] font-bold uppercase tracking-[1.1px]",
});

export const activityTitle = tv({
  base: "mt-1 text-textPrimary text-[22px] leading-[28px] font-bold",
});

export const activityDateBadge = tv({
  base: "flex-row mt-4 items-center gap-1.5 rounded-xl bg-background/70 px-2.5 py-1.5",
});

export const activityDateText = tv({
  base: "text-textSecondary text-[13px] leading-[17px] font-medium",
});

export const activityStats = tv({
  base: "mt-7 flex-row items-end justify-between",
});

export const activityStat = tv({
  base: "flex-1 gap-1",
});

export const activityStatDivider = tv({
  base: "mx-3 h-[54px] w-px bg-secondary",
});

export const activityStatLabel = tv({
  base: "text-textTertinary text-[11px] font-bold uppercase tracking-[0.8px]",
});

export const activityStatValue = tv({
  base: "text-textPrimary text-[22px] leading-[32px] font-bold",
});

export const activityStatUnit = tv({
  base: "text-textSecondary text-[17px] leading-[22px] font-medium",
});

export const activityBadges = tv({
  base: "mt-6 flex-row flex-wrap gap-2.5",
});

export const activityBadge = tv({
  base: "flex-row items-center gap-1.5 rounded-full px-3 py-2",
  variants: {
    tone: {
      success: "bg-cardTertinary",
      warning: "bg-[#3B2B12]",
    },
  },
  defaultVariants: {
    tone: "success",
  },
});

export const activityBadgeText = tv({
  base: "text-primary text-[13px] leading-[17px] font-bold",
  variants: {
    tone: {
      success: "text-primary",
      warning: "text-[#FFA80A]",
    },
  },
  defaultVariants: {
    tone: "success",
  },
});
