import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Toast } from "./index";
import { toastViewport } from "./styles";
import type {
  ShowToastInput,
  ToastContextValue,
  ToastItem,
} from "./types";

const DEFAULT_DURATION_MS = 4000;

export const ToastContext = createContext<ToastContextValue | null>(null);

type ToastProviderProps = {
  children: React.ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [queue, setQueue] = useState<ToastItem[]>([]);
  const [currentToast, setCurrentToast] = useState<ToastItem | null>(null);
  const [visible, setVisible] = useState(false);

  const dismissToast = useCallback(() => {
    if (!currentToast) return;
    setVisible(false);
  }, [currentToast]);

  const showToast = useCallback((input: ShowToastInput) => {
    const item: ToastItem = {
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    };

    setQueue((prev) => [...prev, item]);
  }, []);

  const shiftQueue = useCallback(() => {
    setCurrentToast(null);
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!currentToast && queue.length > 0) {
      const [next, ...rest] = queue;
      setQueue(rest);
      setCurrentToast(next);
      setVisible(true);
    }
  }, [currentToast, queue]);

  useEffect(() => {
    if (!currentToast || !visible) return;

    const duration = currentToast.durationMs ?? DEFAULT_DURATION_MS;
    dismissTimerRef.current = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => {
      if (dismissTimerRef.current) {
        clearTimeout(dismissTimerRef.current);
      }
      dismissTimerRef.current = null;
    };
  }, [currentToast, visible]);

  const contextValue = useMemo<ToastContextValue>(
    () => ({
      showToast,
      dismissToast,
    }),
    [dismissToast, showToast],
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      <SafeAreaView
        pointerEvents="box-none"
        edges={[currentToast?.placement === "bottom" ? "bottom" : "top"]}
        className={toastViewport({ placement: currentToast?.placement ?? "top" })}
      >
        <View className={currentToast?.placement === "bottom" ? "pb-28" : "pt-2"}>
          {currentToast && (
            <Toast
              type={currentToast.type}
              message={currentToast.message}
              description={currentToast.description}
              visible={visible}
              placement={currentToast.placement}
              onRequestClose={dismissToast}
              onHidden={shiftQueue}
            />
          )}
        </View>
      </SafeAreaView>
    </ToastContext.Provider>
  );
}
