
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import TablaScreen from "./screens/TablaScreen";
import EstadisticasScreen from "./screens/EstadisticasScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Tabla 1-14" component={TablaScreen} />
        <Stack.Screen name="Estadísticas" component={EstadisticasScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
