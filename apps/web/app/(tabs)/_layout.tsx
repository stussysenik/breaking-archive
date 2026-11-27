import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#1c1c1c', headerShown: true }}>
      <Tabs.Screen name="index" options={{ title: 'overview' }} />
      <Tabs.Screen name="results" options={{ title: 'results' }} />
      <Tabs.Screen name="timeline" options={{ title: 'timeline' }} />
      <Tabs.Screen name="battles" options={{ title: 'battles' }} />
      <Tabs.Screen name="contribute" options={{ title: 'contribute' }} />
    </Tabs>
  );
}
