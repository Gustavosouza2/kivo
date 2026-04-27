import { tv } from "tailwind-variants";

export const toastContainer = tv({
  base: "w-full max-w-[420px] rounded-2xl border px-4 py-3 flex-row items-start gap-3 overflow-hidden shadow-lg",
  variants: {
    type: {
      success: "bg-[#1A2A22]/95 border-[#43D17D]/45 shadow-[#43D17D]/35",
      error: "bg-[#2A1B22]/95 border-[#EF4A63]/45 shadow-[#EF4A63]/35",
      info: "bg-[#18232E]/95 border-[#53A9FF]/45 shadow-[#53A9FF]/35",
    },
  },
});

export const toastIconWrapper = tv({
  base: "h-6 w-6 rounded-full items-center justify-center mt-0.5",
  variants: {
    type: {
      success: "bg-[#43D17D]/20",
      error: "bg-[#EF4A63]/20",
      info: "bg-[#53A9FF]/20",
    },
  },
});

export const toastMessage = tv({
  base: "text-white font-semibold text-[15px] leading-5",
});

export const toastDescription = tv({
  base: "text-white/85 text-[13px] leading-[18px] mt-0.5",
});

export const toastViewport = tv({
  base: "absolute left-0 right-0 px-4 z-50",
  variants: {
    placement: {
      top: "top-0",
      bottom: "bottom-0 mb-5",
    },
  },
});
