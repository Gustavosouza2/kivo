import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <Text className="text-2xl">TESTE HOME SCREEN</Text>
    </SafeAreaView>
  );
}
