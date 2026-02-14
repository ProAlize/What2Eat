import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>What2Eat Mobile - Milestone A</Text>
      <StatusBar style="auto" />
    </View>
  );
}
