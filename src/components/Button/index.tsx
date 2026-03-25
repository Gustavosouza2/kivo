import { Text, TouchableOpacity } from "react-native";
import { button, buttonText } from "./styles";

type ButtonProps = {
  onPress?: () => void;
  variant?: "primary" | "secondary";
  title: string;
};

export const Button = ({
  title,
  onPress,
  variant = "primary",
}: ButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} className={button({ variant })}>
      <Text className={buttonText({ variant })}>{title}</Text>
    </TouchableOpacity>
  );
};
