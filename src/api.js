import axios from "axios";
import * as SecureStore from "expo-secure-store";

const api = axios.create({
  baseURL: "https://task-flow-back-end-olive.vercel.app",
  timeout: 30000,
});
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export function mensagensDeErro(erro) {
  const dados = erro.response?.data?.erro;
  if (!dados) {
    return ["Não foi possível conectar á API :( "];
  }
  if (typeof dados === "string") {
    return [dados];
  }
  if (dados.detalhes) return dados.detalhes;
  return [dados.mensagem || "Ocorreu um erro inesperado :("];
}

export default api;
