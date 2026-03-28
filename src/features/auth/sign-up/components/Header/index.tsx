import { View, Text } from "react-native";

import { signUpHeaderTitle, signUpHeaderSubTitle } from "./styles";

type SignUpHeaderProps = {
  title: string;
  subtitle: string;
};

export const SignUpHeader = ({ title, subtitle }: SignUpHeaderProps) => {
  return (
    <View className="mb-6">
      <Text className={signUpHeaderTitle()}>{title}</Text>
      <Text className={signUpHeaderSubTitle()}>{subtitle}</Text>
    </View>
  );
};
