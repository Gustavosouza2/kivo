export type ToastType = "success" | "error" | "info";
export type ToastPlacement = "top" | "bottom";

export type ShowToastInput = {
  type: ToastType;
  message: string;
  testID?: string;
  durationMs?: number;
  description?: string;
  placement?: ToastPlacement;
};

export type ToastItem = ShowToastInput & {
  id: string;
};

export type ToastContextValue = {
  showToast: (input: ShowToastInput) => void;
  dismissToast: () => void;
  hideAllToasts: () => void;
};

export type ToastProps = {
  type: ToastType;
  testID?: string;
  message: string;
  visible: boolean;
  description?: string;
  onHidden?: () => void;
  placement?: ToastPlacement;
  onRequestClose?: () => void;
};
