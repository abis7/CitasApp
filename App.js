import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, SafeAreaView, Modal} from 'react-native';
import { useState } from 'react';
export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (

    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Administrador de citas  
      <Text style={styles.tituloBold}> Veterinaria</Text></Text>

    <Modal visible={modalVisible} animationType='slide'>
      <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Formulario de nueva cita</Text>
      <Pressable onPress={() => setModalVisible(false)}>
        <Text style={styles.btnTextoNuevaCita}>Cerrar</Text>
      </Pressable>
      </SafeAreaView>
    </Modal>
    <Pressable style={styles.btnNuevaCita} onPress={() => setModalVisible(true)}>
      <Text style={styles.btnTextoNuevaCita}>Nueva Cita</Text>
    </Pressable>
    </SafeAreaView>

   
  );
}

const styles = StyleSheet.create({
container: {
backgroundColor: '#F3F4F6',
flex: 1
},
titulo: {
textAlign: 'center',
fontSize: 30,
color: '#374151',
fontWeight: '600'
},
tituloBold: {
fontWeight: '900',
color: '#6D28D9',
},
btnNuevaCita: {
backgroundColor: '#6D28D9',
padding: 15,
marginTop: 30,
marginHorizontal: 20,
borderRadius: 10
},
btnTextoNuevaCita: {
textAlign: 'center',
color: '#FFF',
fontSize: 18,
fontWeight: '900',
textTransform: 'uppercase'
},
noPacientes: {
marginTop: 40,
textAlign: 'center',
fontSize: 24,
fontWeight: '600'
},
listado: {
marginTop: 50,
marginHorizontal: 30
}
});