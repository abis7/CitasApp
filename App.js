import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, SafeAreaView, Modal, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [nombrePaciente, setNombrePaciente] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      <Text style={styles.titulo}>
        Administrador de citas  
        <Text style={styles.tituloBold}> Veterinaria</Text>
      </Text>

      <Modal style={styles.formulario} visible={modalVisible} animationType='slide'>
        <SafeAreaView style={styles.contenidoModal}>
          <Text style={styles.tituloModal}>Formulario de nueva cita</Text>
          
          <View style={styles.campo}>
            <Text style={styles.label}>Nombre paciente</Text>
            <TextInput 
              style={styles.input} 
              placeholderTextColor={'#9CA3AF'} 
              placeholder='Nombre paciente' 
              value={nombrePaciente} 
              onChangeText={setNombrePaciente}
              maxLength={20}
            />
          </View>

          <Pressable style={styles.btnCerrar} onPress={() => setModalVisible(false)}>
            <Text style={styles.btnTextoCerrar}>Cerrar</Text>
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
    flex: 1,
    paddingTop: 20
  },
  contenidoModal: {
    backgroundColor: '#F3F4F6',
    flex: 1,
    paddingHorizontal: 20
  },
  tituloModal: {
    textAlign: 'center',
    fontSize: 24,
    color: '#374151',
    fontWeight: '900',
    marginVertical: 20
  },
  campo: {
    marginTop: 10
  },
  label: {
    color: '#374151',
    marginBottom: 8,
    fontSize: 20,
    fontWeight: '600'
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#374151'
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
  },
  btnCerrar: {
    backgroundColor: '#E5E7EB',
    padding: 15,
    marginTop: 30,
    borderRadius: 10
  },
  btnTextoCerrar: {
    textAlign: 'center',
    color: '#374151',
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase'
  }, 
  formulario:{
    backgroundColor: '#6D28D9',
    flex: 1,
  }
});