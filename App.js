import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  StyleSheet,
  Text,
  SafeAreaView,
  Modal,
  FlatList
} from 'react-native';
import { useState } from 'react';

import Formulario from './components/formulario';
import Paciente from './components/paciente';
import InformacionPaciente from './components/InformacionPaciente';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalPaciente, setModalPaciente] = useState(false);
  const [pacientes, setPacientes] = useState([]);
  const [paciente, setPaciente] = useState({});

  const handleGuardarPaciente = (nuevoPaciente) => {
    if (nuevoPaciente.id && pacientes.some((p) => p.id === nuevoPaciente.id)) {
      setPacientes(pacientes.map((p) => p.id === nuevoPaciente.id ? nuevoPaciente : p));
    } else {
      setPacientes([...pacientes, nuevoPaciente]);
    }
    setPaciente({});
    setModalVisible(false);
  };

  const handleEliminarPaciente = (id) => {
    setPacientes(pacientes.filter((p) => p.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.titulo}>
        Administrador de citas
        <Text style={styles.tituloBold}> Veterinaria</Text>
      </Text>

      <Modal visible={modalVisible} animationType="slide">
        <Formulario
          setModalVisible={setModalVisible}
          onGuardar={handleGuardarPaciente}
          paciente={paciente}
        />
      </Modal>

      <Pressable
        style={styles.btnNuevaCita}
        onPress={() => {
          setPaciente({});
          setModalVisible(true);
        }}
      >
        <Text style={styles.btnTextoNuevaCita}>Nueva Cita</Text>
      </Pressable>

      {pacientes.length === 0 ? (
        <Text style={styles.noPacientes}>No hay pacientes</Text>
      ) : (
        <FlatList
          data={pacientes}
          style={styles.listado}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Paciente
              item={item}
              setModalVisible={setModalVisible}
              setPaciente={setPaciente}
              setModalPaciente={setModalPaciente}
              onEliminar={handleEliminarPaciente}
            />
          )}
        />
      )}

      {modalPaciente && (
        <InformacionPaciente
          paciente={paciente}
          setPaciente={setPaciente}
          setModalPaciente={setModalPaciente}
        />
      )}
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
    color: '#6D28D9'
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
    marginTop: 50,
    textAlign: 'center',
    fontSize: 24,
    color: '#374151',
    fontWeight: '600'
  },
  listado: {
    marginTop: 50,
    marginHorizontal: 20
  }
});