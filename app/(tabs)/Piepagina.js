import React from 'react';
import { Text, StyleSheet } from 'react-native';

const PiePagina = () => {
  return (
    <Text style={styles.pie}>
      Creado por Marylin
    </Text>
  );
};

const styles = StyleSheet.create({
  pie: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
    color: 'gray',
  },
});

export default PiePagina;