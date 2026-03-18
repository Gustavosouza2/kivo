import type { LucideIcon } from "lucide-react-native";
import { View, Text } from "react-native";

import { Stepper } from "../Stepper";
import {
  featureSlideTitle,
  featureSlideContainer,
  featureSlideDescription,
  featureSlideIconContainer,
} from "./styles";

type FeatureSlideProps = {
  description: string;
  currentStep: number;
  icon: LucideIcon;
  title: string;
  step: number;
};

export const FeatureSlide = ({
  currentStep,
  description,
  icon: Icon,
  title,
  step,
}: FeatureSlideProps) => {
  return (
    <View className={featureSlideContainer()}>
      <View className={featureSlideIconContainer()}>
        <Icon size={45} />
      </View>
      <Text className={featureSlideTitle()}>{title}</Text>
      <Text className={featureSlideDescription()}>{description}</Text>

      <View>
        <Stepper steps={step} currentStep={currentStep} />
      </View>
    </View>
  );
};
