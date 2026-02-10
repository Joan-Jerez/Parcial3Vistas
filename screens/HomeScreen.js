import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require("../assets/images/foto.jpg")}
        style={styles.foto}
      />

      <Text style={styles.titulo}>Página Inicial</Text>

      <Text style={styles.texto}>Nombre: Joan</Text>
      <Text style={styles.texto}>Apellido: Jerez</Text>
      <Text style={styles.texto}>Matrícula: 2023-1727</Text>
      <Text style={styles.texto}>Correo: Johanjerez53@gmail.com</Text>

      <Pressable
        style={styles.boton}
        onPress={() => navigation.navigate("Tabla 1-14")}
      >
        <Text style={styles.botonTexto}>Ir a Tabla</Text>
      </Pressable>

      <Pressable
        style={styles.boton}
        onPress={() => navigation.navigate("Estadísticas")}
      >
        <Text style={styles.botonTexto}>Ir a Estadísticas</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5"
  },

  foto: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#333"
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10
  },

  texto: {
    fontSize: 17,
    marginTop: 6
  },

  boton: {
    marginTop: 12,
    padding: 12,
    borderWidth: 1,
    borderRadius: 10,
    width: "80%",
    alignItems: "center"
  },

  botonTexto: {
    fontSize: 16,
    fontWeight: "600"
  }
});
