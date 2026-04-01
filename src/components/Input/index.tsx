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

export const Input = ({
  icon,
  error,
  label = "",
  type = "default",
  ...props
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
            isPassword
              ? "default"
              : type === "email"
                ? "email-address"
                : "default"
          }
          autoCapitalize={type === "email" ? "none" : "sentences"}
          placeholderTextColor="#8B8A8B"
          textAlignVertical="center"
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          style={{
            textAlignVertical: "center",
            includeFontPadding: false,
            lineHeight: 16,
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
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
};
