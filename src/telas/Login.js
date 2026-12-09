import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../api";
import { useAuth } from "../contextos/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (email.trim() === "" || senha.trim() === "") {
      setErro("Por favor, preencha todos os campos.");
      return;
    }
    setErro("");
    setCarregando(true);
    try {
      const resposta = await api.post("/auth/login", {
        email: email.trim(),

        senha,
      });
      // console.log("Entrando com", email);
      const { token, usuario } = resposta.data;

      await login(usuario, token);
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    } finally {
      setCarregando(false);
    }
  }
  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />
        <Text style={styles.titulo}>TaskFlow</Text>
        <Text style={styles.subtitulo}>
          Gerencie suas tarefas de forma eficiente e organizada.
        </Text>
        <Text style={styles.rotulo}>Email</Text>
        <TextInput
          style={styles.campo}
          placeholder="Email"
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
            value={senha}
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
              {mostrarSenha ? "Ocultar Senha" : "Mostrar Senha"}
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
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.textoBotao}>Entrar</Text>
          )}
        </Pressable>
        <Pressable
          onPress={() => {
            console.log("Clicou em Esqueci a senha");
          }}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botaoEsqueciSenha,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotaoEsqueciSenha}>Esqueci a senha</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  conteudo: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 88,
    height: 88,
    alignSelf: "center",
    marginBottom: 12,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1B5E9A",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1E293B",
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
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  textoMostrarSenha: {
    color: "#1B5E9A",
    fontWeight: "bold",
  },
  erro: {
    color: "#B91C1C",
    marginTop: 12,
  },
  botaoEntrar: {
    backgroundColor: "#1B5E9A",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  botaoPressionado: {
    backgroundColor: "#164A7A",
  },
  textoBotaoEntrar: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoEsqueciSenha: {
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 12,
  },
  textoBotaoEsqueciSenha: {
    color: "#1B5E9A",
    fontSize: 16,
    fontWeight: "bold",
  },
});
