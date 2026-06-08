import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const gamesData = [
  { id: '1', title: 'The Legend of Zelda', description: 'Aventura e exploração na terra de Hyrule.' },
  { id: '2', title: 'Super Mario Bros', description: 'Corrida e plataformas com Mario.' },
  { id: '3', title: 'Minecraft', description: 'Construção e sobrevivência em um mundo aberto.' },
];

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Details', { game: item })}
    >
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={gamesData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  item: {
    padding: 20,
    marginVertical: 8,
    backgroundColor: '#ddd',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
  },
});