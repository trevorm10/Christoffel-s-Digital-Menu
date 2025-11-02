import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MenuProvider } from './context/MenuContext';
import HomeScreen from './screens/HomeScreen';
import MenuManagementScreen from './screens/MenuManagementScreen';
import GuestFilterScreen from './screens/GuestFilterScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <MenuProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: "Christoffel's Restaurant" }}
          />
          <Stack.Screen 
            name="Manage Menu" 
            component={MenuManagementScreen}
            options={{ title: "Manage Menu Items" }}
          />
          <Stack.Screen 
            name="Guest Filter" 
            component={GuestFilterScreen}
            options={{ title: "Filter Menu by Course" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </MenuProvider>
  );
}
