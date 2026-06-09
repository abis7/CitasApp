import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const Paciente = ({
  item,
  setModalVisible,
  setPaciente,
  setModalPaciente,
  onEliminar
}) => {

  const handleEditar = () => {
    setPaciente(item);
    setModalVisible(true);
  };

  const handleVerDetalle = () => {
    setPaciente(item);
    setModalPaciente(true);
  };

  const handleEliminar = () => {
    onEliminar(item.id);
  };

  return (
    <Pressable
      style={styles.contenedor}
      onLongPress={handleVerDetalle}
    >
      <Text style={styles.label}>Paciente</Text>
      <Text style={styles.texto}>{item.paciente}</Text>

      <Text style={styles.label}>Propietario</Text>
      <Text style={styles.fecha}>{item.propietario}</Text>

      <Text style={styles.label}>Fecha</Text>
      <Text style={styles.fecha}>{item.fecha}</Text>

      <View style={styles.contenedorBotones}>
        <Pressable style={[styles.btn, styles.btnEditar]} onPress={handleEditar}>
          <Text style={styles.btnTexto}>Editar</Text>
        </Pressable>

        <Pressable style={[styles.btn, styles.btnEliminar]} onPress={handleEliminar}>
          <Text style={styles.btnTexto}>Eliminar</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 12,
    borderBottomColor: '#94A3B8',
    borderBottomWidth: 1,
  },
  label: {
    color: '#374151',
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 5,
  },
  texto: {
    color: '#6D28D9',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },
  fecha: {
    color: '#374151',
    marginBottom: 10,
  },
  contenedorBotones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  btnEditar: {
    backgroundColor: '#F59E0B',
  },
  btnEliminar: {
    backgroundColor: '#EF4444',
  },
  btnTexto: {
    color: '#FFF',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});

export default Paciente;