import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import GameDetailsScreen from './src/screens/GameDetailsScreen';
import Header from './src/components/Header';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            header: () => <Header title="Lista de Jogos" />,
          }}
        />
        <Stack.Screen
          name="Details"
          component={GameDetailsScreen}
          options={{
            headerShown: true,
            title: 'Detalhes do Jogo', // titulo padrão
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}