import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export const Screeen3 = () => {
  const [acumulador, setAcumulador] = useState(5);

  return (
    <View style={styles.container}>
      <Text style={styles.value}>Acumulador: {acumulador}</Text>
      <Button title="Sumar 5" onPress={() => setAcumulador(acumulador + 5)} />
      <Button title="Restar 5" onPress={() => setAcumulador(acumulador - 5)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  value: { fontSize: 24, marginBottom: 20 },
});

