import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Keyboard, Platform, View } from "react-native";
import { Toast } from "./index";
import type { ShowToastInput, ToastContextValue, ToastItem } from "./types";

const DEFAULT_DURATION_MS = 3000;
const TOAST_HEIGHT = 80;
const SPACING = 8;

export const ToastContext = createContext<ToastContextValue | null>(null);

type ToastProviderProps = {
  children: React.ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>(
    {},
  ).current;

  // Keyboard event listeners
  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const hideToast = useCallback(
    (id: string) => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      if (timers[id]) {
        clearTimeout(timers[id]);
        delete timers[id];
      }
    },
    [timers],
  );

  const showToast = useCallback(
    (input: ShowToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const toast: ToastItem = {
        ...input,
        id,
        durationMs: input.durationMs ?? DEFAULT_DURATION_MS,
      };
      setToasts((prev) => [...prev, toast]);

      timers[id] = setTimeout(() => {
        hideToast(id);
      }, toast.durationMs);

      // Haptic feedback
      if (Platform.OS !== "web") {
        import("react-native-haptic-feedback")
          .then(({ default: Haptic }) => {
            const method =
              toast.type === "error"
                ? "notificationError"
                : toast.type === "success"
                  ? "notificationSuccess"
                  : "impactLight";
            Haptic.trigger(method);
          })
          .catch(() => {});
      }
    },
    [hideToast, timers],
  );

  const dismissToast = useCallback(() => {
    setToasts((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      if (timers[last.id]) {
        clearTimeout(timers[last.id]);
        delete timers[last.id];
      }
      return prev.slice(0, -1);
    });
  }, [timers]);

  const hideAllToasts = useCallback(() => {
    setToasts([]);
    Object.keys(timers).forEach((id) => {
      clearTimeout(timers[id]);
      delete timers[id];
    });
  }, [timers]);

  const contextValue = useMemo<ToastContextValue>(
    () => ({
      showToast,
      dismissToast,
      hideAllToasts,
    }),
    [showToast, dismissToast, hideAllToasts],
  );

  // Separate toasts by placement
  const bottomToasts = toasts.filter((t) => t.placement !== "top");
  const topToasts = toasts.filter((t) => t.placement === "top");

  const renderToast = (toast: ToastItem, index: number) => {
    const isTop = toast.placement === "top";
    const stackOffset = index * (TOAST_HEIGHT + SPACING);

    const style = isTop
      ? {
          position: "absolute" as const,
          top: 50 + stackOffset + SPACING,
          left: 16,
          right: 16,
          zIndex: 9999 + index,
          elevation: 9999 + index,
        }
      : {
          position: "absolute" as const,
          bottom: keyboardHeight + 16 + stackOffset + SPACING,
          left: 16,
          right: 16,
          zIndex: 9999 + index,
          elevation: 9999 + index,
        };

    // If keyboard is open and toast is bottom-placed, move to top
    if (!isTop && keyboardHeight > 0) {
      style.top = 50 + stackOffset + SPACING;
      delete style.bottom;
    }

    return (
      <View key={toast.id} style={style} pointerEvents="auto">
        <Toast
          type={toast.type}
          message={toast.message}
          description={toast.description}
          visible={true}
          placement={toast.placement}
          testID={toast.testID}
          onRequestClose={() => hideToast(toast.id)}
        />
      </View>
    );
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9999,
          elevation: 9999,
          pointerEvents: "box-none",
        }}
      >
        {topToasts.map((toast, index) => renderToast(toast, index))}
        {bottomToasts.map((toast, index) => renderToast(toast, index))}
      </View>
    </ToastContext.Provider>
  );
}
