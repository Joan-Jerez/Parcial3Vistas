import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView } from "react-native";

export default function TablaScreen() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState([]);

  const generarTabla = () => {
    const n = Number(numero);

    if (Number.isNaN(n)) {
      setResultado(["Ingrese un número válido"]);
      return;
    }

    if (n > 14) {
      setResultado(["Solo se permiten números hasta 14"]);
      return;
    }

    let lista = [];

    for (let i = 1; i <= 14; i++) {
      lista.push(`${n} × ${i} = ${n * i}`);
    }

    setResultado(lista);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tabla del 1 al 14</Text>

      <TextInput
        style={styles.input}
        placeholder="Escribe un número"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <Pressable style={styles.boton} onPress={generarTabla}>
        <Text>Generar</Text>
      </Pressable>

      <ScrollView style={styles.caja}>
        {resultado.map((item, index) => (
          <Text key={index} style={styles.linea}>{item}</Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 10 },
  boton: { borderWidth: 1, padding: 12, alignItems: "center", borderRadius: 10 },
  caja: { marginTop: 12, borderWidth: 1, borderRadius: 10, padding: 12, height: 320 },
  linea: { fontSize: 16, marginBottom: 6 }
});
