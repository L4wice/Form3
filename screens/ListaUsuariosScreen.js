import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function ListaUsuariosScreen({ usuarios }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  nome: { fontWeight: "bold" }
});
