import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';


export default function App() {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <View style={styles.container}>
    <Modal
    visible={open}
    transparent={true}
    animationType="fade"
    onRequestClose={() => setOpen(false)}>
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
      <Text style={styles.modalText}>This is modal</Text>
      <Pressable onPress={() => setOpen(false)} style={styles.button}>
        <Text style={styles.textButton}>Close</Text>
      </Pressable>
      </View>
      </View>
      </Modal>
      <Pressable onPress={() => setOpen(true)} style={styles.button}>
        <Text style={styles.textButton}>Show modal message</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#fff',
  alignItems: 'center',
  justifyContent: 'center',
},
overlay: {
  flex: 1,
  backgroundColor: "gray",
  alignItems: 'center',
  justifyContent: "center"
},
modalBox: {
  width: 300,
  backgroundColor: 'white',
  padding: 25,
},
modalText: {
  fontSize: 18,
  marginBottom: 20,
  textAlign: 'center',
},
button: {
  outlineWidth: 3,
  paddingVertical: 10,
  paddingHorizontal: 20,
  alignSelf: 'center',
},
textButton: {
  textAlign: 'center',
  fontSize: 20,
},
modalView: {
  margin: 20,
  padding: 35,
  textAlign: "center",
  marginBottom: 15,
}

})
