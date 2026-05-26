import { ActivityIndicator, View } from 'react-native';

import theme from '@/theme';

type HomeFooterProps = {
  isLoadingMore: boolean;
  hasRuns: boolean;
};

export const HomeFooter = ({ hasRuns, isLoadingMore }: HomeFooterProps) => {
  if (!hasRuns || !isLoadingMore) {
    return null;
  }

  return (
    <View className="py-4">
      <ActivityIndicator color={theme.primary} />
    </View>
  );
};
