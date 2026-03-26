import React from 'react';
import { View, StyleSheet } from 'react-native';

import Titulo from './Titulo';
import Parrafo from './Parrafo';
import PiePagina from './Piepagina';

export default function App() {
  return (
    <View style={styles.container}>
      <Titulo />
      <Parrafo />
      <PiePagina />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});