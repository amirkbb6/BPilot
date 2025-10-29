import { PropsWithChildren } from 'react';
import { View } from 'react-native';

export const Card = ({ children }: PropsWithChildren) => (
  <View className="bg-white/80 dark:bg-muted-dark/80 rounded-3xl p-5 shadow-md shadow-black/5">
    {children}
  </View>
);
