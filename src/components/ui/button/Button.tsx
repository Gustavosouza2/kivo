import { Text, TouchableOpacity } from "react-native";


import { button, buttonText } from "./styles";

type ButtonProps = {
  variant?: "primary" | "secondary" | "google";
  icon?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  title: string;
};

export function Button({
  icon,
  title,
  onPress,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={button({ variant, disabled })}
    >
      {icon}
      <Text className={buttonText({ variant, disabled })}>{title}</Text>
    </TouchableOpacity>
  );
}
