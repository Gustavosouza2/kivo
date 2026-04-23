import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  type TextInputProps,
} from "react-native";

import {
  inputField,
  inputIcon,
  inputLabel,
  inputRightIcon,
  inputContainer,
} from "./styles";

type InputProps = TextInputProps & {
  type?: "default" | "password" | "email";
  icon?: React.ReactNode;
  label?: string;
  error?: string;
};

export function Input({
  icon,
  error,
  label = "",
  type = "default",
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { onChangeText } = props;

  const getVariant = () => {
    if (error) return "error";
    if (isFocused) return "focus";
    return "default";
  };

  const isPassword = type === "password";

  return (
    <View>
      {label && <Text className={inputLabel()}>{label}</Text>}

      <View className={inputContainer({ type: getVariant() })}>
        {icon && <View className={inputIcon()}>{icon}</View>}

        <TextInput
          {...props}
          className={inputField()}
          secureTextEntry={isPassword && !showPassword}
          keyboardType={
            props.keyboardType
              ? props.keyboardType
              : isPassword
                ? "default"
                : type === "email"
                  ? "email-address"
                  : "default"
          }
          autoCapitalize={type === "email" ? "none" : "sentences"}
          placeholderTextColor="#8B8A8B"
          textAlignVertical="center"
          style={{
            textAlignVertical: "center",
            includeFontPadding: false,
            lineHeight: 16,
          }}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          onChangeText={onChangeText}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            className={inputRightIcon()}
          >
            {showPassword ? (
              <EyeOff size={20} color="#908F90" />
            ) : (
              <Eye size={20} color="#908F90" />
            )}
          </TouchableOpacity>
        )}
      </View>

      {error && <Text className="text-danger text-sm mt-1">{error}</Text>}
    </View>
  );
}
