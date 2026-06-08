import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function GameDetailsScreen({ route }) {
  const { game } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{game.title}</Text>
      <Text style={styles.description}>{game.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  description: {
    marginTop: 16,
    fontSize: 16,
  },
});