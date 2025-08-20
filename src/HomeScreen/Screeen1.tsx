import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

export const HomeScreen = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <Button title="Ir a Productos" onPress={() => navigation.navigate('Productos')} />
      <Button title="Ir a Screen 3" onPress={() => navigation.navigate('Screen3')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});

