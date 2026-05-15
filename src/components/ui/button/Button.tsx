import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

import { button, buttonText } from "./styles";

type ButtonProps = {
  variant?: "primary" | "secondary" | "google";
  icon?: React.ReactNode;
  onPress?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  testID?: string;
  title: string;
};

export function Button({
  icon,
  title,
  testID,
  onPress,
  isLoading,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={button({ variant, disabled })}
      testID={testID}
    >
      {icon}

      {isLoading ? (
        <ActivityIndicator
          size="small"
          color="#00000066"
          className="mr-2 py-0.5"
        />
      ) : (
        <Text className={buttonText({ variant, disabled })}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
