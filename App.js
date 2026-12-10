import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListeScreen from './src/screens/ListeScreen';
import DetayScreen from './src/screens/DetayScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';

/* Alt sekme (Bottom Tab) ve sayfa geçiş (Stack) yapıları oluşturuluyor */
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* Alt sekmeleri (Liste ve Kaydedilenler) yöneten bileşen */
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        /* Her sekme için uygun ikon seçiliyor */
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Liste') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{ title: 'Doğu Anadolu İlleri' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

/* Ana uygulama bileşeni: Sekmeleri ve Detay ekranını Stack içinde birleştirir */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayScreen}
          options={({ route }) => ({
            title: route.params?.il?.name || 'İl Detayı',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}