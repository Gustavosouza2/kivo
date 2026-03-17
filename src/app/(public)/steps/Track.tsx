import { SafeAreaView } from "react-native-safe-area-context";
import { View, Image } from "react-native";
import { Play } from "lucide-react-native";

import { FeatureSlide } from "@/components/FeatureSlide";
import { Button } from "@/components/Button";

export default function Track() {
  return (
    <SafeAreaView className="flex-1 px-12">
      <View className="w-full pt-4">
        <Image
          source={require("@/assets/images/kivo-logo.png")}
          className="w-14 h-14"
          resizeMode="contain"
        />
      </View>

      <View className="flex-1 items-center justify-center">
        <FeatureSlide
          icon={Play}
          title="Acompanhe cada passo"
          description="Registe as suas corridas com precisão. Acompanhe a distância e o tempo em tempo real"
        />
      </View>

      <View className="w-full gap-4 pb-20">
        <Button title="Próximo" variant="primary" onPress={() => {}} />
        <Button title="Pular" variant="secondary" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}
