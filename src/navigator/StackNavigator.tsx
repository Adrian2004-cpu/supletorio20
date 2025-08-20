import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { Productos } from '../HomeScreen/Productos';
import { Screeen3 } from '../HomeScreen/Screeen3';
import { HomeScreen } from '../HomeScreen/Screeen1';






const Stack = createStackNavigator();

const StackNavigator = () => (
  <Stack.Navigator >
    <Stack.Screen name="Screen1" component={HomeScreen} options={{ title: 'Pantalla 1' }} />
    <Stack.Screen name="Productos" component={Productos} options={{ title: 'Pantalla 2' }} />
    <Stack.Screen name="Screen3" component={Screeen3} options={{ title: 'Pantalla 3' }} />
  </Stack.Navigator>
);

export default StackNavigator;