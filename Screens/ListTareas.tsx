import { StyleSheet,FlatList,Alert, View,TextInput,TouchableOpacity ,Text } from "react-native";
import { useFonts,DancingScript_700Bold } from "@expo-google-fonts/dancing-script";
import { useState } from "react";
import Header from "../components/header";
import { StatusBar } from "expo-status-bar";
import ConfirmModal from "../components/modal";
import DateTimePicker from '@react-native-community/datetimepicker';


export default function ListTareas() {

//tareas ingresar
const [tasks, setTasks] = useState<{ title: string; description: string; date: string }[]>([]);
const [completedTasks, setCompletedTasks] = useState<{ title: string; description: string; date: string }[]>([]);

const [showConfirm, setShowConfirm] = useState(false);
const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

const [taskText, setTaskText] = useState("");
const [taskDescription, setTaskDescription] = useState("");
const [taskDate, setTaskDate] = useState("");

//tipo de letra
  let [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

//funcionalidad 

const addTask = () => {
  if (taskText.trim() === "") {
    Alert.alert("Error", "La tarea no puede estar vacía");
    return;
  }
  const newTask = {
    title: taskText,
    description: taskDescription,
    date: taskDate,


  
  }
    setTasks([...tasks, newTask]);
    setTaskText("");
    setTaskDate("");
    setTaskDescription("");

};

const confirmComplete = () => {
  if (selectedIndex === null) return;

  const task = tasks[selectedIndex];

  setCompletedTasks(prev => [...prev, task]);

  setTasks(prev =>
    prev.filter((_, i) => i !== selectedIndex)
  );

  setShowConfirm(false);
  setSelectedIndex(null);
};

const completeTask = (indexToComplete: number) => {
  setSelectedIndex(indexToComplete);
  setShowConfirm(true);
};


  return (

    <View style={styles.container}>
      <Header title="Lista de Tareas"/>
      <TextInput
        placeholder="¿Cual es tu tarea?: "
        style={styles.input}
        value={taskText}
        onChangeText={setTaskText}
        />
        <TextInput
        placeholder="Descripción: "
        style={styles.input}
        value={taskDescription}
        onChangeText={setTaskDescription}
        />
        
        <TextInput
        placeholder="Fecha de la tarea: "
        style={styles.input}
        value={taskDate}
        onChangeText={setTaskDate}
        />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Agregar</Text>
        <Text>Tareas: {tasks.length}</Text>
      </TouchableOpacity>


      <StatusBar style="auto" />

<FlatList
  style={{ flex: 1 }}
  contentContainerStyle={{ paddingBottom: 40 }}
  data={tasks}
  keyExtractor={(item, index) => index.toString()}
  renderItem={({ item, index }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => completeTask(index)}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>

      {item.description !== "" && (
        <Text style={styles.cardDescription}>
          {item.description}
        </Text>
      )}

      {item.date !== "" && (
        <Text style={styles.cardDate}>
          📅 {item.date}
        </Text>
      )}
    </TouchableOpacity>
  )}
/>

<ConfirmModal
  visible={showConfirm}
  onCancel={() => setShowConfirm(false)}
  onConfirm={confirmComplete}
/>

    </View>



  );




}

const styles = StyleSheet.create({
  container: {
      flex: 1,
  },

  input: {
      borderWidth: 1,
      borderColor: '#ccc',
      padding: 10,
      margin: 20,
      borderRadius: 10,
      fontSize: 18
  },
  button:{
    backgroundColor: '#0864a2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  buttonText:{
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
  backgroundColor: "#ffffff",
  padding: 18,
  marginHorizontal: 20,
  marginVertical: 8,
  borderRadius: 12,
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 6,
  elevation: 3
  },
  cardText: {
    fontSize: 18,
    color: "#333",
  },
cardTitle: {
  fontSize: 18,
  fontWeight: "bold",
  color: "#222",
},

cardDescription: {
  marginTop: 6,
  fontSize: 15,
  color: "#555",
},

cardDate: {
  marginTop: 6,
  fontSize: 14,
  color: "#0864a2",
},
  
});
