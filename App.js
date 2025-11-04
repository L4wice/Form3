import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import CadastroScreen from "./screens/CadastroScreen";
import ListaUsuariosScreen from "./screens/ListaUsuariosScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [usuarios, setUsuarios] = useState([]);

  const adicionarUsuario = (usuario) => {
    setUsuarios((prev) => [...prev, usuario]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          options={{ headerShown: false }}
        >
          {(props) => <LoginScreen {...props} usuarios={usuarios} />}
        </Stack.Screen>
        <Stack.Screen 
          name="Cadastro" 
          options={{ title: "Crie sua Conta" }}
        >
          {(props) => <CadastroScreen {...props} adicionarUsuario={adicionarUsuario} usuarios={usuarios} />}
        </Stack.Screen>
        <Stack.Screen 
          name="ListaUsuarios" 
          options={{ 
            title: "Usuários Cadastrados",
            headerBackVisible: false 
          }}
        >
          {(props) => <ListaUsuariosScreen {...props} usuarios={usuarios} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}