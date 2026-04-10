import { Text, TouchableOpacity, View } from 'react-native';

import { GoogleIcon } from '@/assets/icons/GoogleIcon';

import { button, buttonText } from './Button.styles';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'google';
  icon?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  title: string;
};

export function Button({
  icon,
  title,
  onPress,
  disabled = false,
  variant = 'primary',
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={button({ variant, disabled })}
    >
      {variant === 'google' && (
        <View className="w-6 h-6 items-center justify-center">
          <GoogleIcon size={18} />
        </View>
      )}
      {icon}
      <Text className={buttonText({ variant, disabled })}>{title}</Text>
    </TouchableOpacity>
  );
}
