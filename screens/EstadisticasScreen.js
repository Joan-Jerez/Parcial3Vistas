

import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";

export default function EstadisticasScreen() {

  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [mayor, setMayor] = useState("");
  const [menor, setMenor] = useState("");
  const [promedio, setPromedio] = useState("");

  const calcular = () => {
    const n1 = Number(a);
    const n2 = Number(b);
    const n3 = Number(c);
    if (Number.isNaN(n1) || Number.isNaN(n2) || Number.isNaN(n3)) {
      setMayor("Error");
      setMenor("Error");
      setPromedio("Error");
      return;
    }

    const max = Math.max(n1, n2, n3);
    const min = Math.min(n1, n2, n3);
    const avg = (n1 + n2 + n3) / 3;

    setMayor(max);
    setMenor(min);
    setPromedio(avg);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mayor, Menor y Promedio</Text>

      <TextInput style={styles.input} placeholder="Número 1" keyboardType="numeric" value={a} onChangeText={setA} />
      <TextInput style={styles.input} placeholder="Número 2" keyboardType="numeric" value={b} onChangeText={setB} />
      <TextInput style={styles.input} placeholder="Número 3" keyboardType="numeric" value={c} onChangeText={setC} />

      <Pressable style={styles.boton} onPress={calcular}>
        <Text>Calcular</Text>
      </Pressable>

      <View style={styles.resultado}>
        <Text style={styles.textoRes}>Mayor: {mayor}</Text>
        <Text style={styles.textoRes}>Menor: {menor}</Text>
        <Text style={styles.textoRes}>Promedio: {promedio}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 10 },
  boton: { borderWidth: 1, padding: 12, alignItems: "center", borderRadius: 10 },
  resultado: { marginTop: 14, borderWidth: 1, borderRadius: 10, padding: 12 },
  textoRes: { fontSize: 16, marginBottom: 6 }
});
