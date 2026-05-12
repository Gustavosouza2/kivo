import { tv } from "tailwind-variants";

export const tabBarTV = tv({
  slots: {
    wrapper: "absolute bottom-0 left-0 right-0 items-center",
    pill: [
      "flex-row w-[88%] h-20 rounded-full items-center",
      "bg-[#18181B/90]",
      "border border-[#3E3C3D]",
    ],
    tab: "flex-1 items-center justify-center",
    glow: "absolute w-14 h-14 rounded-full bg-primary/30",
    bubble:
      "absolute w-14 h-14 rounded-full bg-primary items-center justify-center",
    iconWrapper: "items-center gap-0.5 ",
    label: "text-[10px] font-medium text-textTertinary",
  },
});
