import { ActivityCard } from '@/components/ui/activity-card';

type HomeEmptyProps = {
  isLoadingFirstPage: boolean;
};

export const HomeEmpty = ({ isLoadingFirstPage }: HomeEmptyProps) => {
  if (isLoadingFirstPage) {
    return null;
  }

  return <ActivityCard isEmpty testID="home-activity-card" />;
};
