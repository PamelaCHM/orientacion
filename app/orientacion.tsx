import { LinearGradient } from "expo-linear-gradient"; //Fondos degradados
import * as ScreenOrientation from "expo-screen-orientation"; //API nativa para bloquear desbloquear 
import { useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OrientacionScreen() {
    const [orientation, setOrientation] = useState("portrait");

    useEffect(() => {
        const subscription = Dimensions.addEventListener("change", ({ window }) => {
            const { width, height } = window;
            setOrientation(width > height ? "landscape" : "portrait");
        }
        )

        return () => subscription?.remove();
    }, []);

    async function bloquearVertical() {
        try {
            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
        } catch (_) {
        }
    }

    async function bloquearHorizontal() {
        try {
            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
        } catch (_) {
        }
    }

    async function permitirLibre() {
        try {
            await ScreenOrientation.unlockAsync();
        } catch (_) {
        }
    }

return (
    <LinearGradient
      colors={["#ab5287ff", "#983b79ff", "#d43394ff"]}
      style={{ flex: 1, padding: 20, justifyContent: "center" }}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Orientación del dispositivo</Text>

        <Text style={styles.orientText}>
          {orientation === "portrait" ? "📱 Vertical" : "📺 Horizontal"}
        </Text>

        <Text style={styles.desc}>
          Esta pantalla demuestra cómo detectar y cambiar la orientación del dispositivo.
        </Text>

        <TouchableOpacity style={styles.btn} onPress={bloquearVertical}>
          <Text style={styles.btnText}>Bloquear Vertical</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={bloquearHorizontal}>
          <Text style={styles.btnText}>Bloquear Horizontal</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, { backgroundColor: "#50b8f0ff" }]} onPress={permitirLibre}>
          <Text style={styles.btnText}>Permitir Libre</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 25,
    borderRadius: 20,
  },
  title: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  orientText: {
    fontSize: 24,
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  desc: {
    fontSize: 16,
    color: "#e0e0e0",
    textAlign: "center",
    marginBottom: 30,
  },
  btn: {
    backgroundColor: "#e476e4ff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  btnText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
  },
});