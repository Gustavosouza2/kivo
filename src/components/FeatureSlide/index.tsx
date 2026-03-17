import type { LucideIcon } from "lucide-react-native";
import { View, Text } from "react-native";

import { Stepper } from "./Stepper";
import {
  featureSlideTitle,
  featureSlideContainer,
  featureSlideDescription,
  featureSlideIconContainer,
} from "./styles";

type FeatureSlideProps = {
  description: string;
  icon: LucideIcon;
  title: string;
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

      <View>
        <Stepper steps={3} currentStep={0} />
      </View>
    </View>
  );
};
