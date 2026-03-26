import { View, Text, Button,TouchableOpacity,StyleSheet,  } from "react-native";
import Header from "../components/header";
import { useFonts,DancingScript_700Bold } from "@expo-google-fonts/dancing-script";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";

export default function Home() {

  const [userName, setUserName] = useState("");

  const navigation = useNavigation<any>();

  const logout = async () => {
    await AsyncStorage.removeItem("loggedUser");
    navigation.replace("Login");
  };

  useEffect(() => {

  const loadUser = async () => {
    const data = await AsyncStorage.getItem("loggedUser");

    if (data) {
      const user = JSON.parse(data);

      // cambia "username" según el modelo
      setUserName(user.username || user.nombre || user.email);
    }
  };

  loadUser();

}, []);


  let [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }


  

  return (

     <View style={styles.container}>

      <Header title="Herramientas de estudio" />
      <Text style={styles.welcome}>
       ¡Bienvenido, {userName}! 
      </Text>

      <View style={styles.content}>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("ListTareas")}>
          <Text style={styles.cardTitle}>📝 Lista de tareas</Text>
          <Text style={styles.cardSubtitle}>Organiza tus pendientes </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Cliente")}>
          <Text style={styles.cardTitle}>👤 Perfil de cliente</Text>
          <Text style={styles.cardSubtitle}>Gestiona tu información </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Graficos")}>
          <Text style={styles.cardTitle}>📊 Gráficos de estudio</Text>
          <Text style={styles.cardSubtitle}>Visualiza tu progreso </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
                

      </View>

    </View>

  );
}
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  content: {
    padding: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 22,
    borderRadius: 16,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#222",
  },

  cardSubtitle: {
    fontSize: 14,
    color: "#666",
  },
logoutBtn: {
  marginTop: 20,
  padding: 15,
  backgroundColor: "#ff4d4d",
  borderRadius: 12,
  alignItems: "center",
},

logoutText: {
  color: "white",
  fontWeight: "bold",
  fontSize: 16,
},

welcome: {
  fontSize: 30,
  fontFamily: "DancingScript_700Bold",
  fontWeight: "bold",
  marginBottom: 20,
  textAlign: "left",
},

});
