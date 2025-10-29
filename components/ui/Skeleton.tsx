import { View } from 'react-native';

export const Skeleton = ({ height = 120, width = '100%' }: { height?: number; width?: number | string }) => (
  <View
    accessibilityRole="progressbar"
    className="bg-muted-light dark:bg-muted-dark/60 rounded-2xl overflow-hidden"
    style={{ height, width }}
  />
);
