import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ConfirmModal from "../components/modal";

export default function LoginScreen({ navigation }: any) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleLogin = async () => {

    if (username.trim() === "" || password.trim() === "") {
      setModalMessage("Ingresa usuario y contraseña");
      setShowModal(true);
      return;
    }

    try {

      const storedUsers = await AsyncStorage.getItem("users");
      const users = storedUsers ? JSON.parse(storedUsers) : [];

      // 🔍 Buscar usuario
      const userFound = users.find(
        (u: any) =>
          u.username.toLowerCase() === username.toLowerCase() &&
          u.password === password
      );

      if (!userFound) {
        setModalMessage("Usuario o contraseña incorrectos");
        setShowModal(true);
        return;
      }

      await AsyncStorage.setItem("loggedUser", JSON.stringify(userFound));
      navigation.replace("Home");
      
    } catch (error) {
      setModalMessage("Error al iniciar sesión");
      setShowModal(true);
    }
  };

  const handleModalConfirm = () => {
    setShowModal(false);

    if (modalMessage.includes("exitoso")) {
      navigation.replace("Home"); // o tu pantalla principal
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Iniciar sesión</Text>

      <TextInput
        placeholder="Usuario"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Contraseña"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Registro")}>
        <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
      </TouchableOpacity>

      <ConfirmModal
        visible={showModal}
        message={modalMessage}
        onConfirm={handleModalConfirm}
        onCancel={() => setShowModal(false)}
        showCancel={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f2f2f2",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
    color: "#0864a2",
  },

  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  button: {
    backgroundColor: "#0864a2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  link: {
    marginTop: 15,
    textAlign: "center",
    color: "#0864a2",
    fontWeight: "bold",
  },

});