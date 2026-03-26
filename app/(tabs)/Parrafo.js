import React from 'react';
import { Text, StyleSheet } from 'react-native';

const Parrafo = () => {
  return (
    <Text style={styles.parrafo}>
      Esta es una aplicación creada con React Native. 
      Aquí estamos aprendiendo a trabajar con componentes 
      para construir interfaces de usuario.
    </Text>
  );
};

const styles = StyleSheet.create({
  parrafo: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
});

export default Parrafo;