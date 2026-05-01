import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import {
  Text,
  TextInput,
  type TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

import {
  inputContainer,
  inputField,
  inputIcon,
  inputLabel,
  inputRightIcon,
} from "./styles";

type InputProps = TextInputProps & {
  type?: "default" | "password" | "email";
  icon?: React.ReactNode;
  label?: string;
  error?: string;
  onlyNumbers?: boolean;
};

export function Input({
  icon,
  error,
  label = "",
  type = "default",
  onlyNumbers = false,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const getVariant = () => {
    if (error) return "error";
    if (isFocused) return "focus";
    return "default";
  };

  const isPassword = type === "password";

  const handleChange = (text: string) => {
    if (onlyNumbers) {
      const digits = text.replace(/\D/g, "");
      props.onChangeText?.(digits);
      return;
    }

    props.onChangeText?.(text);
  };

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
          onChangeText={handleChange}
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
