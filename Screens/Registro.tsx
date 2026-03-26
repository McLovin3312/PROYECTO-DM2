import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ConfirmModal from "../components/modal";

export default function RegisterScreen({ navigation }: any) {


  // 🧠 ESTADOS
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  // 🏆 REGISTRAR
  const handleRegister = async () => {

    // ❌ CAMPOS VACÍOS
    if (
      username.trim() === "" ||
      email.trim() === "" ||
      phone.trim() === "" ||
      password.trim() === ""
    ) {
      setModalMessage("Completa todos los campos");
      setShowModal(true);
      return;
    }

    // 📧 VALIDACIÓN EMAIL SIMPLE
    if (!email.includes("@") || !email.includes(".")) {
      setModalMessage("Correo electrónico inválido");
      setShowModal(true);
      return;
    }

    // 📱 VALIDACIÓN TELÉFONO (solo números)
    if (!/^[0-9]+$/.test(phone)) {
      setModalMessage("El teléfono solo debe contener números");
      setShowModal(true);
      return;
    }

    // 🔒 CONTRASEÑA
    if (password.length < 8) {
      setModalMessage("La contraseña debe tener mínimo 8 caracteres");
      setShowModal(true);
      return;
    }

    try {

      const storedUsers = await AsyncStorage.getItem("users");
      let users = storedUsers ? JSON.parse(storedUsers) : [];

      // 🚫 DUPLICADOS (ANTI-CRASH 💀)
      const userExists = users.some((u: any) => {

        const uUsername = u.username?.toLowerCase?.() || "";
        const uEmail = u.email?.toLowerCase?.() || "";
        const uPhone = u.phone || "";

        return (
          uUsername === username.toLowerCase() ||
          uEmail === email.toLowerCase() ||
          uPhone === phone
        );
      });

      if (userExists) {
        setModalMessage("Usuario, correo o teléfono ya registrados");
        setShowModal(true);
        return;
      }

      // ✅ NUEVO USUARIO
      const newUser = {
        username,
        email,
        phone,
        password,
      };

      users.push(newUser);

      await AsyncStorage.setItem("users", JSON.stringify(users));

      // 🎉 ÉXITO
      setModalMessage("Usuario registrado correctamente 🎉");
      setShowModal(true);

    } catch (error) {
      console.log("ERROR REGISTRO:", error);
      setModalMessage("No se pudo registrar");
      setShowModal(true);
    }
  };

  // 🔐 CONFIRMAR MODAL
  const handleModalConfirm = () => {
    setShowModal(false);

    if (modalMessage.includes("correctamente")) {
      navigation.navigate("Login");
    }
  };

  // 🏆 UI
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Registro</Text>

      <TextInput
        placeholder="Usuario unico"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Correo electrónico"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Teléfono"
        style={styles.input}
        keyboardType="numeric"
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="Contraseña"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Registrarse</Text>
      </TouchableOpacity>

      {/* 🔥 MODAL */}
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

// 🎨 ESTILOS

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
    fontSize: 16,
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

});