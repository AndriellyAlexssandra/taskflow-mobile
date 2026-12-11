import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";
import FundoGradienteAnimado from "../componentes/FundoGradienteAnimado";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [senha_hash, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (email.trim() === "" || senha_hash.trim() === "") {
      setErro("Por favor, preencha todos os campos.");
      return;
    }
    setErro("");
    setCarregando(true);
    try {
      const payload = JSON.stringify({
        email: email.trim(),
        senha_hash,
        password: senha_hash,
        usuario: email.trim(),
        login: email.trim(),
      });
      const resposta = await api.post("/auth/login", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      const { token, usuario } = resposta.data;
      await login(usuario, token);
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <FundoGradienteAnimado>
      <SafeAreaView style={styles.tela}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.conteudo}
        >
          <Image
            source={require("../../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.titulo}>TaskFlow</Text>
          <Text style={styles.subtitulo}>
            Gerencie suas tarefas de forma eficiente e organizada.
          </Text>

          <Text style={styles.rotulo}>Email</Text>
          <TextInput
            style={styles.campo}
            placeholder="Email"
            placeholderTextColor="#94A3B8"
            value={email}
            onChangeText={(texto) => {
              setEmail(texto);
              setErro("");
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <Text style={styles.rotulo}>Senha</Text>
          <View style={styles.linhaSenha}>
            <TextInput
              style={[styles.campo, styles.campoSenha]}
              placeholder="Senha"
              placeholderTextColor="#94A3B8"
              value={senha_hash}
              onChangeText={(texto) => {
                setSenha(texto);
                setErro("");
              }}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
            />
            <Pressable
              onPress={() => setMostrarSenha(!mostrarSenha)}
              accessibilityRole="button"
              style={styles.botaoMostrarSenha}
            >
              <Text style={styles.textoBotaoMostrarSenha}>
                {mostrarSenha ? "Ocultar" : "Mostrar"}
              </Text>
            </Pressable>
          </View>

          {erro ? <Text style={styles.erro}>{erro}</Text> : null}

          <Pressable
            onPress={entrar}
            disabled={carregando}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.botaoEntrar,
              pressed && styles.botaoPressionado,
            ]}
          >
            {carregando ? (
              <ActivityIndicator color="#1B5E9A" />
            ) : (
              <Text style={styles.textoBotaoEntrar}>Entrar</Text>
            )}
          </Pressable>

          <Pressable
            onPress={() => {
              console.log("Clicou em Esqueci a senha");
            }}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.botaoEsqueciSenha,
              pressed && styles.botaoEsqueciPressionado,
            ]}
          >
            <Text style={styles.textoBotaoEsqueciSenha}>Esqueci a senha</Text>
          </Pressable>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </FundoGradienteAnimado>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "transparent",
  },
  conteudo: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 96,
    height: 96,
    alignSelf: "center",
    marginBottom: 12,
    backgroundColor: "transparent",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 15,
    color: "#E2E8F0",
    textAlign: "center",
    marginBottom: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 6,
  },
  campo: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#1E293B",
  },
  linhaSenha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  campoSenha: {
    flex: 1,
  },
  botaoMostrarSenha: {
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  textoBotaoMostrarSenha: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  erro: {
    color: "#FECACA",
    backgroundColor: "rgba(185, 28, 28, 0.35)",
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  botaoEntrar: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  botaoPressionado: {
    backgroundColor: "#E2E8F0",
  },
  textoBotaoEntrar: {
    color: "#1B5E9A",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoEsqueciSenha: {
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 12,
  },
  botaoEsqueciPressionado: {
    backgroundColor: "rgba(255, 255, 255, 0.28)",
  },
  textoBotaoEsqueciSenha: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});