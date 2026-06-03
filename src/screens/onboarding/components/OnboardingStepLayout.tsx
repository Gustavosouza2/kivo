import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OnboardingHeader } from './OnboardingHeader';

type OnboardingStepLayoutProps = {
  children: ReactNode;
  footer: ReactNode;
  subtitle: string;
  title: string;
};

export function OnboardingStepLayout({
  children,
  footer,
  subtitle,
  title,
}: OnboardingStepLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      className="flex-1"
      keyboardVerticalOffset={insets.top + 20}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
      >
        <View className="flex-1">
          <OnboardingHeader title={title} subtitle={subtitle} />

          {children}

          <View className="pt-24 mt-auto">{footer}</View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
