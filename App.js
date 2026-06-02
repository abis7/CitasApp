import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, SafeAreaView, Modal } from 'react-native';
import { useState } from 'react';
import Formulario from './components/formulario';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [pacientes, setPacientes] = useState([]); // aqui se guardaran los pacientes que se vayan creando
  const [paciente, setPaciente] = useState({}); // aqui se guardara el paciente que acaba de crear

  const handleGuardarPaciente = (nuevoPaciente) => {
    setPacientes([...pacientes, nuevoPaciente]);
    setPaciente(nuevoPaciente);
    setModalVisible(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.titulo}>
        Administrador de citas
        <Text style={styles.tituloBold}> Veterinaria</Text>
      </Text>

      <Modal visible={modalVisible} animationType='slide'>
        <Formulario
          setModalVisible={setModalVisible}
          onGuardar={handleGuardarPaciente}
        />
      </Modal>

      <Pressable
        style={styles.btnNuevaCita}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.btnTextoNuevaCita}>Nueva Cita</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F4F6',
    flex: 1,
    paddingTop: 20
  },
  titulo: {
    textAlign: 'center',
    fontSize: 30,
    color: '#374151',
    fontWeight: '600',
    marginTop: 20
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
  }
});