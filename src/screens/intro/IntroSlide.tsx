import type { LucideIcon } from "lucide-react-native";
import { Text, View } from "react-native";

type IntroSlideProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function IntroSlide({
  icon: Icon,
  title,
  description,
}: IntroSlideProps) {
  return (
    <View className="flex-1 items-center justify-center px-4">
      <View className="w-32 h-32 rounded-full bg-primary/20 items-center justify-center mb-8">
        <Icon size={64} color="#3cc972" strokeWidth={1.5} />
      </View>

      <Text className="text-3xl font-bold text-textPrimary text-center mb-4">
        {title}
      </Text>

      <Text className="text-base text-textTertinary text-center leading-6">
        {description}
      </Text>
    </View>
  );
}
