// app/_layout.tsx
import { Tabs, Slot } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>Coach AI Agent</Text>
    </View>
  );
}

export default function RootLayout() {
  return (
    <View style={{ flex: 1 }}>
      <AppHeader />
      <Tabs
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'dashboard') iconName = focused ? 'ios-home' : 'ios-home-outline';
            else if (route.name === 'run-tracker') iconName = focused ? 'ios-walk' : 'ios-walk-outline';
            else if (route.name === 'meals') iconName = focused ? 'ios-restaurant' : 'ios-restaurant-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tabs.Screen name="dashboard" options={{ tabBarLabel: 'Dashboard' }} />
        <Tabs.Screen name="run-tracker" options={{ tabBarLabel: 'Run Tracker' }} />
        <Tabs.Screen name="meals" options={{ tabBarLabel: 'Meals' }} />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#222',
    paddingTop: 48,
    paddingBottom: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});