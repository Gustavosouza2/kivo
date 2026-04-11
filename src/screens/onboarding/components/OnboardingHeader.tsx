import { View, Text } from "react-native";

type OnboardingHeaderProps = {
  title: string;
  subtitle: string;
};

export function OnboardingHeader({ title, subtitle }: OnboardingHeaderProps) {
  return (
    <View className="mb-6">
      <Text className="text-3xl font-bold text-textPrimary text-center mb-2">
        {title}
      </Text>
      <Text className="text-base text-textTertinary text-center">
        {subtitle}
      </Text>
    </View>
  );
}
