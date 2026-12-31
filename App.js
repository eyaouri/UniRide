import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import './src/locales/i18n';

import LoginScreen from './src/screens/LoginScreen';
import AdminScreen from './src/screens/AdminScreen';
import HomeMapScreen from './src/screens/HomeMapScreen';
import CreateRideScreen from './src/screens/CreateRideScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Admin"
          component={AdminScreen}
          options={{ title: 'Espace Admin' }}
        />
        <Stack.Screen
          name="Home"
          component={HomeMapScreen}
          options={{ title: 'UniRide - Trajets' }}
        />
        <Stack.Screen
          name="CreateRide"
          component={CreateRideScreen}
          options={{ title: 'Publier un trajet' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}