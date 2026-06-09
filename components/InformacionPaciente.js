import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet, SafeAreaView } from 'react-native';

export default function InformacionPaciente({ paciente, setPaciente, setModalPaciente }) {

  const cerrarModal = () => {
    setModalPaciente(false);
    setPaciente({});
  };

  return (
    <Modal visible={true} animationType="slide">
      <SafeAreaView style={styles.container}>

        <Text style={styles.titulo}>
          Informacion <Text style={styles.tituloBold}>Paciente</Text>
        </Text>

        <Pressable style={styles.botonCerrar} onPress={cerrarModal}>
          <Text style={styles.textoCerrar}>X CERRAR</Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.label}>NOMBRE:</Text>
          <Text style={styles.valor}>{paciente?.paciente}</Text>

          <Text style={styles.label}>PROPIETARIO:</Text>
          <Text style={styles.valor}>{paciente?.propietario}</Text>

          <Text style={styles.label}>EMAIL:</Text>
          <Text style={styles.valor}>{paciente?.email}</Text>

          <Text style={styles.label}>TELÉFONO:</Text>
          <Text style={styles.valor}>{paciente?.telefono}</Text>

          <Text style={styles.label}>FECHA ALTA:</Text>
          <Text style={styles.valor}>{paciente?.fecha}</Text>

          <Text style={styles.label}>SÍNTOMAS:</Text>
          <Text style={styles.valor}>{paciente?.sintomas}</Text>
        </View>

      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F59E0B',
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '600',
    textAlign: 'center',
    color: '#FFF',
    marginTop: 20,
    marginBottom: 25,
  },
  tituloBold: {
    fontWeight: '900',
  },
  botonCerrar: {
    backgroundColor: '#D97706',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },
  textoCerrar: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 2,
  },
  valor: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
});