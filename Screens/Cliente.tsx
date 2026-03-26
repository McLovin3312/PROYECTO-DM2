import {View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, Alert} from "react-native";
import { useState, useEffect } from "react";
import Header from "../components/header";
import ConfirmModal from "../components/modal";
import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Cliente = {
  id: string;
  nombre: string;
  apellido: string;
  correo: string;
  fechaNacimiento: string;
};

export default function ClienteScreen() {

  // 🧠 ESTADOS


  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [userKey, setUserKey] = useState(""); // 🔐 clave por usuario

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");

  const [editandoId, setEditandoId] = useState<string | null>(null);

  // 📅 CALENDARIO
  const [showPicker, setShowPicker] = useState(false);
  const [date, setDate] = useState(new Date());

  // 🗑️ ELIMINACIÓN
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [clienteAEliminar, setClienteAEliminar] = useState<string | null>(null);

 

  // 🔐 CARGAR USUARIO Y CLIENTES
  

  useEffect(() => {
    const cargarDatos = async () => {

      const userData = await AsyncStorage.getItem("loggedUser");

      if (!userData) return;

      const user = JSON.parse(userData);

      const key = `clientes_${user.email}`; // ⭐ clave única
      setUserKey(key);

      const data = await AsyncStorage.getItem(key);
      const clientesGuardados = data ? JSON.parse(data) : [];

      setClientes(clientesGuardados);
    };

    cargarDatos();
  }, []);

  // ===============================
  // 💾 GUARDAR EN STORAGE
  // ===============================

  const guardarEnStorage = async (lista: Cliente[]) => {
    await AsyncStorage.setItem(userKey, JSON.stringify(lista));
  };

  // ===============================
  // 🟢 CREAR o ACTUALIZAR
  // ===============================
  

  const guardarCliente = () => {

    if (!nombre || !apellido || !correo || !fechaNacimiento) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    // ❌ NO PERMITIR CORREOS REPETIDOS
    const correoRepetido = clientes.some(
      c =>
        c.correo.toLowerCase() === correo.toLowerCase() &&
        c.id !== editandoId
    );

    if (correoRepetido) {
      Alert.alert("Error", "Este correo ya existe");
      return;
    }

    let nuevaLista: Cliente[];

    if (editandoId) {
      // ✏️ ACTUALIZAR
      nuevaLista = clientes.map(c =>
        c.id === editandoId
          ? { ...c, nombre, apellido, correo, fechaNacimiento }
          : c
      );
      setEditandoId(null);

    } else {
      // 🆕 CREAR
      const nuevoCliente: Cliente = {
        id: Date.now().toString(),
        nombre,
        apellido,
        correo,
        fechaNacimiento,
      };

      nuevaLista = [...clientes, nuevoCliente];
    }

    setClientes(nuevaLista);
    guardarEnStorage(nuevaLista);
    limpiarFormulario();
  };

  const limpiarFormulario = () => {
    setNombre("");
    setApellido("");
    setCorreo("");
    setFechaNacimiento("");
  };

  // ===============================
  // ✏️ EDITAR
  // ===============================

  const editarCliente = (cliente: Cliente) => {
    setNombre(cliente.nombre);
    setApellido(cliente.apellido);
    setCorreo(cliente.correo);
    setFechaNacimiento(cliente.fechaNacimiento);
    setEditandoId(cliente.id);
  };

  // ===============================
  // 📅 FECHA
  // ===============================

  const onChangeDate = (_: any, selectedDate?: Date) => {
    setShowPicker(false);

    if (selectedDate) {
      const formatted =
        selectedDate.getDate() +
        "/" +
        (selectedDate.getMonth() + 1) +
        "/" +
        selectedDate.getFullYear();

      setFechaNacimiento(formatted);
    }
  };

  // ===============================
  // 🗑️ ELIMINAR
  // ===============================

  const pedirEliminarCliente = (id: string) => {
    setClienteAEliminar(id);
    setShowDeleteConfirm(true);
  };

  const confirmarEliminar = () => {

    if (!clienteAEliminar) return;

    const nuevaLista = clientes.filter(c => c.id !== clienteAEliminar);

    setClientes(nuevaLista);
    guardarEnStorage(nuevaLista);

    setShowDeleteConfirm(false);
    setClienteAEliminar(null);
  };

  // ===============================
  // 🏆 UI
  // ===============================

  return (
    <View style={styles.container}>

      <Header title="Clientes" />

      {/* 🧾 FORMULARIO */}
      <View style={styles.form}>

        <TextInput
          placeholder="Nombre"
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
        />

        <TextInput
          placeholder="Apellido"
          style={styles.input}
          value={apellido}
          onChangeText={setApellido}
        />

        <TextInput
          placeholder="Correo"
          style={styles.input}
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
        />

        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowPicker(true)}
        >
          <Text style={{ color: fechaNacimiento ? "#000" : "#999" }}>
            {fechaNacimiento || "Seleccionar fecha de nacimiento"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={guardarCliente}>
          <Text style={styles.buttonText}>
            {editandoId ? "Actualizar cliente" : "Guardar cliente"}
          </Text>
        </TouchableOpacity>

      </View>

      {/* 📋 LISTA */}
      <FlatList
        data={clientes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => editarCliente(item)}
          >
            <Text style={styles.cardTitle}>
              {item.nombre} {item.apellido}
            </Text>

            <Text>✉️ {item.correo}</Text>
            <Text>🎂 {item.fechaNacimiento}</Text>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => pedirEliminarCliente(item.id)}
            >
              <Text style={styles.deleteText}>Eliminar</Text>
            </TouchableOpacity>

          </TouchableOpacity>
        )}
      />

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="calendar"
          onChange={onChangeDate}
        />
      )}

      <ConfirmModal
        visible={showDeleteConfirm}
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={confirmarEliminar}
      />

    </View>
  );
}
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  form: {
    padding: 20,
  },

  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  button: {
    backgroundColor: "#0864a2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "white",
    padding: 18,
    marginHorizontal: 20,
    marginVertical: 8,
    borderRadius: 14,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },

  deleteButton: {
    backgroundColor: "#e74c3c",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  deleteText: {
    color: "white",
    fontWeight: "bold",
  },

});