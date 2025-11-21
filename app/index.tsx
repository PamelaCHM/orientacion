import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  return (
    //contener full Screen
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Pantalla de Inicio
      </Text>

      <Button
        title="Ir a pantalla de orientación"
        onPress={() => router.push("/orientacion")}//event handler para agregar pantalla a la NavStack
      />
    </View>
  );
}
