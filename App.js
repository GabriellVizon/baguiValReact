import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import GameDetailsScreen from './src/screens/GameDetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Lista de Jogos' }} />
        <Stack.Screen name="Details" component={GameDetailsScreen} options={{ title: 'Detalhes do Jogo' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}