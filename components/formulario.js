import { View, Text, Pressable, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView, ScrollView, TextInput } from 'react-native'

const Formulario = ({ setModalVisible, onGuardar }) => {
  const [paciente, setPaciente] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [sintomas, setSintomas] = useState('');

  const handleCita = () => {
    if ([paciente, propietario, email, telefono, fecha, sintomas].includes('')) {
      alert('Todos los campos son obligatorios');
      return;
    }

    const nuevoPaciente = { 
      id: Date.now().toString(),
      paciente,
      propietario,
      email,
      telefono,
      fecha,
      sintomas
    };

    onGuardar(nuevoPaciente);
    setModalVisible(false);
  }

  return (
    <SafeAreaView style={styles.formulario}>
        <ScrollView>
            <Text style={styles.titulo}>Nueva <Text style={styles.tituloBold}>cita</Text></Text>

            <View style={styles.campo}>
                <Text style={styles.label}>Nombre del paciente</Text>
                <TextInput
                  style={styles.input}
                  value={paciente}
                  onChangeText={setPaciente}
                  placeholder='Nombre del paciente'
                  placeholderTextColor='#9CA3AF'
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Nombre del propietario</Text>
                <TextInput
                  style={styles.input}
                  value={propietario}
                  onChangeText={setPropietario}
                  placeholder='Nombre del propietario'
                  placeholderTextColor='#9CA3AF'
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder='Email'
                  placeholderTextColor='#9CA3AF'
                  keyboardType='email-address'
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Teléfono</Text>
                <TextInput
                  style={styles.input}
                  value={telefono}
                  onChangeText={setTelefono}
                  placeholder='Teléfono'
                  placeholderTextColor='#9CA3AF'
                  keyboardType='phone-pad'
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Fecha</Text>
                <TextInput
                  style={styles.input}
                  value={fecha}
                  onChangeText={setFecha}
                  placeholder='Fecha (DD/MM/YYYY)'
                  placeholderTextColor='#9CA3AF'
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Síntomas</Text>
                <TextInput
                  style={styles.input}
                  value={sintomas}
                  onChangeText={setSintomas}
                  placeholder='Describe los síntomas'
                  placeholderTextColor='#9CA3AF'
                  multiline={true}
                  numberOfLines={4}
                />
            </View>

            <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
                <Text style={styles.btnNuevaCitaTexto}>Guardar cita</Text>
            </Pressable>

            <Pressable style={styles.btnCancelar} onPress={() => setModalVisible(false)}>
                <Text style={styles.btnCancelarTexto}>X cancelar</Text>
            </Pressable>
        </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 30,
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
  },
  campo: {
    marginTop: 10,
    marginHorizontal: 30,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  formulario: {
    backgroundColor: "#6D28D9",
    flex: 1,
  },
  btnCancelar: {
    marginVertical: 30,
    backgroundColor: "#5827A4",
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
  },
  btnCancelarTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
  btnNuevaCita: {
    marginVertical: 50,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnNuevaCitaTexto: {
    color: "#5827A4",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  },
});

export default Formulario