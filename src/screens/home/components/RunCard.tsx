import { View } from 'react-native';

import { ActivityCard } from '@/components/ui/activity-card';
import type { RunActivityCardModel } from '../hooks/useHomeFeed';

type RunCardProps = {
  index?: number;
  run: RunActivityCardModel;
};

export const RunCard = ({ index = 0, run }: RunCardProps) => {
  return (
    <View className={index === 0 ? 'mt-2' : 'mt-5'}>
      <ActivityCard {...run} />
    </View>
  );
};
