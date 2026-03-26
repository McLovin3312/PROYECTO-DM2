import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from '../Screens/Login';
import Home from '../Screens/Home';
import ListTareas from '../Screens/ListTareas';
import Cliente from "../Screens/Cliente"; 
import React from "react";
import RegisterScreen from "../Screens/Registro";

const Stack = createNativeStackNavigator();

export default function Stacknavigation() { 
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ title: 'Inicio' }} />
        <Stack.Screen name="ListTareas" component={ListTareas} options={{ title: 'Tareas' }} />
        <Stack.Screen name="Cliente" component={Cliente} options={{ title: 'Cliente' }} />
        <Stack.Screen name="Registro" component={RegisterScreen} options={{ title: 'Registro' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
