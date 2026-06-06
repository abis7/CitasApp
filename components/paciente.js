import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const Paciente = ({ item, setModalVisible, setPaciente, setModalPaciente }) => {

  const handleEditar = () => {
    setPaciente(item);       
    setModalVisible(true);   
  }

  const handleEliminar = () => {
    setModalPaciente(true);   
    setPaciente(item);        
  }

  return (
    <Pressable style={styles.btn}>
      <View style={styles.contenedor}>
        <Text style={styles.label}>Paciente</Text>
        <Text style={styles.texto}>{item.paciente}</Text>
        <Text style={styles.fecha}>{item.fecha}</Text>

        <View style={styles.contenedorBotones}>
          <Pressable style={[styles.btnEditar, styles.btn]} onPress={handleEditar}>
            <Text style={styles.btnTexto}>Editar</Text>
          </Pressable>

          <Pressable style={[styles.btnEliminar, styles.btn]} onPress={handleEliminar}>
            <Text style={styles.btnTexto}>Eliminar</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#FFF', padding: 20, borderBottomColor: '#94a3b8', borderBottomWidth: 1 },
  label: { color: '#374151', textTransform: 'uppercase', fontWeight: '700', marginBottom: 10 },
  texto: { color: '#6d28d9', fontSize: 24, fontWeight: '700', marginBottom: 10 },
  fecha: { color: '#374151' },
  contenedorBotones: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  btn: { paddingVertical: 5, paddingHorizontal: 20, borderRadius: 5 },
  btnEliminar: { backgroundColor: '#ef4444' },
  btnEditar: { backgroundColor: '#f59e0b' },
  btnTexto: { color: '#FFF', fontWeight: '700', textTransform: 'uppercase' },
})

export default Paciente