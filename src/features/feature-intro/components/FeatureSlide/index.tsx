import type { LucideIcon } from "lucide-react-native";
import { Text, View } from "react-native";

import {
  featureSlideContainer,
  featureSlideDescription,
  featureSlideIconContainer,
  featureSlideTitle,
} from "./styles";

type FeatureSlideProps = {
  description: string;
  currentStep: number;
  icon: LucideIcon;
  title: string;
  step: number;
};

export const FeatureSlide = ({
  description,
  icon: Icon,
  title,
}: FeatureSlideProps) => {
  return (
    <View className={featureSlideContainer()}>
      <View className={featureSlideIconContainer()}>
        <Icon size={45} />
      </View>
      <Text className={featureSlideTitle()}>{title}</Text>
      <Text className={featureSlideDescription()}>{description}</Text>
    </View>
  );
};
