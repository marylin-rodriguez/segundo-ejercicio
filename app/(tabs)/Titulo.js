import React from 'react';
import { Text, StyleSheet } from 'react-native';

const Titulo = () => {
  return (
    <Text style={styles.titulo}>
      Bienvenido a mi App
    </Text>
  );};

const styles = StyleSheet.create({
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
});

export default Titulo;