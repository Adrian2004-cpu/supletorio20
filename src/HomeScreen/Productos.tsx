import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export const Products =[
  
    {
        name: 'mouse',
        price: 50,
    },
    {
        name:'laptop',
        price: 1500
    },
    {
        name:'teclado',
        price: 80
    },
    {
        name: 'monitor',
        price: 120
    },
    
];

export const Productos = () => {
  return (
    <View>
      <FlatList
        data={Products}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}: ${item.price}</Text>
        )}
      />
      <Text style={styles.total}>Total a pagar: ${total}</Text>
    </View>
  )
}

const total = Products.reduce((sum, item) => sum + item.price, 0);


const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { fontSize: 18, marginVertical: 5 },
  total: { fontSize: 20, fontWeight: 'bold', marginTop: 20 },
});

