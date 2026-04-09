import { View, Image } from 'react-native';

export const FeatureIntroHeader = () => {
  return (
    <View className="w-full pt-4">
      <Image
        source={require('@/assets/images/kivo-logo.png')}
        className="w-14 h-14"
        resizeMode="contain"
      />
    </View>
  );
};
