import { tv } from "tailwind-variants";

export const tabBarTV = tv({
  slots: {
    wrapper: "absolute bottom-0 left-0 right-0 items-center",
    pill: "flex-row items-center",
    tab: "flex-1 h-full items-center justify-center",
    activeItem:
      "min-w-[56px] h-[56px] rounded-full border border-primary/35 items-center justify-center gap-0.5",
    bubble:
      "h-full w-full rounded-full bg-primary/18 items-center justify-center gap-0.5",
    iconWrapper: "items-center gap-0.5 ",
    activeLabel: "text-[10px] font-semibold text-primary",
    label: "text-[10px] font-medium text-textTertinary",
  },
});
