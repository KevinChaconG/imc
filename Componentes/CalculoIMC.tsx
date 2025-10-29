import { View, Text, Button } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function CalculoIMC() {
    const [peso, setPeso] = useState<number>(67)
    const [altura, setAltura] = useState<number>(160)
    const imc: number = Math.round(((peso / (altura * altura)) * 10000) * 100) / 100
    const [mensaje, setMensaje] = useState<string>()

    function sumarPeso() {
        setPeso(peso + 1)
    }

    function sumarAltura() {
        setAltura(altura + 1)
    }

    function restarPeso() {
        setPeso(peso - 1)
    }

    function restarAltura() {
        setAltura(altura - 1)
    }

  useEffect(() => {
    if (imc < 18.5) {
      setMensaje('Bajo de peso');
    } else if (imc >= 18.5 && imc < 25) {
      setMensaje('Peso normal');
    } else if (imc >= 25 && imc < 30) {
      setMensaje('Sobrepeso');
    } else {
      setMensaje('Obesidad');
    }
  }, [imc]);

    return (
        <View>
            <Text>Peso: {peso}kg</Text>
            <Text>Altura: {altura}m</Text>

            <Button title='Aumentar Peso' onPress={sumarPeso}></Button>
            <Button title='Disminuir Peso' onPress={restarPeso}></Button>

            <Button title='Aumentar Altura' onPress={sumarAltura}></Button>
            <Button title='Disminuir Altura' onPress={restarAltura}></Button>

            <Text>IMC: {imc}</Text>
            <Text>{mensaje}</Text>



        </View>


    )
}
