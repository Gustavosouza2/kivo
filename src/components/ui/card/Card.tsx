import { useState } from 'react';
import type React from 'react';
import {
  View,
  Text,
  Pressable,
  type ViewProps,
  type TextProps,
  type PressableProps,
} from 'react-native';

import {
  cardDescription,
  cardContainer,
  cardContent,
  cardFooter,
  cardHeader,
  cardTitle,
} from './styles';

type CardVariant = 'default' | 'elevated' | 'success';
type CardSpacing = 'none' | 'compact' | 'comfortable' | 'spacious';

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  testID?: string;
};

type CardProps = BaseProps &
  Omit<PressableProps, 'children' | 'className'> & {
    variant?: CardVariant;
  };

type CardContentProps = BaseProps &
  ViewProps & {
    spacing?: CardSpacing;
  };

type CardHeaderProps = BaseProps &
  ViewProps & {
    align?: 'left' | 'center' | 'right';
  };

type CardFooterProps = BaseProps &
  ViewProps & {
    justify?: 'start' | 'center' | 'between' | 'end';
  };

type CardTextProps = TextProps & {
  children: React.ReactNode;
  className?: string;
};

export function Card({
  children,
  className = '',
  variant = 'default',
  disabled = false,
  ...props
}: CardProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <Pressable
      {...props}
      accessibilityRole={props.onPress ? 'button' : undefined}
      disabled={disabled}
      className={cardContainer({
        variant,
        pressed: isPressed && !disabled,
        className,
      })}
      onPressIn={(event) => {
        setIsPressed(true);
        props.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setIsPressed(false);
        props.onPressOut?.(event);
      }}
    >
      {children}
    </Pressable>
  );
}

export function CardContent({
  children,
  className = '',
  spacing = 'comfortable',
  ...props
}: CardContentProps) {
  return (
    <View className={cardContent({ spacing, className })} {...props}>
      {children}
    </View>
  );
}

export function CardHeader({
  children,
  className = '',
  align = 'left',
  ...props
}: CardHeaderProps) {
  return (
    <View className={cardHeader({ align, className })} {...props}>
      {children}
    </View>
  );
}

export function CardTitle({ children, className = '', ...props }: CardTextProps) {
  return (
    <Text className={cardTitle({ className })} {...props}>
      {children}
    </Text>
  );
}

export function CardDescription({ children, className = '', ...props }: CardTextProps) {
  return (
    <Text className={cardDescription({ className })} {...props}>
      {children}
    </Text>
  );
}

export function CardFooter({
  children,
  className = '',
  justify = 'start',
  ...props
}: CardFooterProps) {
  return (
    <View className={cardFooter({ justify, className })} {...props}>
      {children}
    </View>
  );
}
