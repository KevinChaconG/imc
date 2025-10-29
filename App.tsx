import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CalculoIMC from './Componentes/CalculoIMC';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Calculadora IMC</Text>
      <CalculoIMC></CalculoIMC>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
