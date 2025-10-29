import { Text, View } from 'react-native';

export const Badge = ({ label }: { label: string }) => (
  <View className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
    <Text className="text-xs font-medium text-primary">{label}</Text>
  </View>
);
