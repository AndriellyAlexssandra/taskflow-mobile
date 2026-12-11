import { useEffect, useRef } from "react";
import { Animated, Dimensions, Easing, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");
const TAMANHO_ESPIRAL = Math.max(width, height) * 1.1;

export default function FundoGradienteAnimado({ children }) {
  // Valores de animação para rotação e pulsação
  const rotacionar1 = useRef(new Animated.Value(0)).current;
  const rotacionar2 = useRef(new Animated.Value(0)).current;
  const escala1 = useRef(new Animated.Value(1)).current;
  const escala2 = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. Rotação contínua da Espiral 1 (Sentido horário)
    Animated.loop(
      Animated.timing(rotacionar1, {
        toValue: 1,
        duration: 16000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // 2. Rotação contínua da Espiral 2 (Sentido anti-horário)
    Animated.loop(
      Animated.timing(rotacionar2, {
        toValue: 1,
        duration: 22000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // 3. Pulsação orgânica da Espiral 1
    Animated.loop(
      Animated.sequence([
        Animated.timing(escala1, {
          toValue: 1.25,
          duration: 7000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(escala1, {
          toValue: 0.9,
          duration: 7000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 4. Pulsação orgânica da Espiral 2
    Animated.loop(
      Animated.sequence([
        Animated.timing(escala2, {
          toValue: 0.85,
          duration: 9000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(escala2, {
          toValue: 1.2,
          duration: 9000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const spin1 = rotacionar1.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const spin2 = rotacionar2.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });

  return (
    <View style={styles.container}>
      {/* 1. Base gradiente sutil de fundo */}
      <LinearGradient
        colors={["#06142E", "#0B1120", "#140A26"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* 2. Espiral Fluida 1 (Azul Ciano / Aqua neon girando no topo) */}
      <Animated.View
        style={[
          styles.espiralContainer,
          styles.posicaoEspiral1,
          {
            transform: [
              { rotate: spin1 },
              { scale: escala1 },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={["#06B6D4", "#0891B2", "rgba(6, 182, 212, 0.4)", "rgba(124, 58, 237, 0)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.espiralCorpo}
        />
      </Animated.View>

      {/* 3. Espiral Fluida 2 (Roxo Violeta / Magenta girando embaixo) */}
      <Animated.View
        style={[
          styles.espiralContainer,
          styles.posicaoEspiral2,
          {
            transform: [
              { rotate: spin2 },
              { scale: escala2 },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={["#7C3AED", "#6D28D9", "rgba(147, 51, 234, 0.4)", "rgba(6, 182, 212, 0)"]}
          start={{ x: 0.2, y: 0.2 }}
          end={{ x: 0.8, y: 0.8 }}
          style={styles.espiralCorpo}
        />
      </Animated.View>

      {/* 4. Camada de brilho central se misturando */}
      <LinearGradient
        colors={["rgba(6, 182, 212, 0.12)", "rgba(124, 58, 237, 0.15)", "rgba(0,0,0,0)"]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.conteudo}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
  espiralContainer: {
    position: "absolute",
    width: TAMANHO_ESPIRAL,
    height: TAMANHO_ESPIRAL,
    opacity: 0.55,
  },
  posicaoEspiral1: {
    top: -TAMANHO_ESPIRAL * 0.25,
    left: -TAMANHO_ESPIRAL * 0.25,
  },
  posicaoEspiral2: {
    bottom: -TAMANHO_ESPIRAL * 0.25,
    right: -TAMANHO_ESPIRAL * 0.25,
  },
  espiralCorpo: {
    width: "100%",
    height: "100%",
    borderRadius: TAMANHO_ESPIRAL / 2, // Formato circular/espiral orgânico
  },
  conteudo: {
    flex: 1,
    zIndex: 10,
  },
});