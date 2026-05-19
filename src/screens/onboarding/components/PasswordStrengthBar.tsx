import { Text, View } from "react-native";

type PasswordStrengthBarProps = {
  score: number;
  label: string;
  color: string;
};

export function PasswordStrengthBar({
  score,
  label,
  color,
}: PasswordStrengthBarProps) {
  return (
    <View className="mt-4">
      <View className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <View
          className="h-full rounded-full"
          style={{
            width: `${score}%`,
            backgroundColor: color,
          }}
        />
      </View>
      <View className="flex-row justify-between items-center mt-2">
        <Text className="text-xs text-textTertinary">Força da senha</Text>
        <Text className="text-xs font-medium" style={{ color }}>
          {label}
        </Text>
      </View>
    </View>
  );
}
