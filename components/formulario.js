import React, { useState } from 'react'
import { 
  View, Text, Pressable, StyleSheet, SafeAreaView, 
  ScrollView, TextInput, Platform, Alert
} from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker';

const Formulario = ({ setModalVisible, onGuardar }) => {
  const [paciente, setPaciente] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [sintomas, setSintomas] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [mostrarPicker, setMostrarPicker] = useState(false);

  const limpiarFormulario = () => {
    setPaciente('');
    setPropietario('');
    setEmail('');
    setTelefono('');
    setFecha('');
    setSintomas('');
    setSelectedDate(new Date());
    setMostrarPicker(false);
  }

  const manejarFecha = (evento, nuevaFecha) => {
    setMostrarPicker(Platform.OS === 'ios');
    if (nuevaFecha) {
      setSelectedDate(nuevaFecha);
      setFecha(nuevaFecha.toLocaleDateString('es-MX'));
    }
  };

  const handleCita = () => {
    if ([paciente, propietario, email, telefono, fecha, sintomas].includes('')) {
      if (Platform.OS === 'web') {
        alert('Todos los campos son obligatorios');
      } else {
        Alert.alert('Error', 'Todos los campos son obligatorios');
      }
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
    limpiarFormulario();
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
          <Text style={styles.label}>Fecha de la cita {fecha ? `(${fecha})` : ''}</Text>

          {Platform.OS === 'web' ? (
            <input
              type="date"
              style={{
                backgroundColor: '#FFF',
                padding: 15,
                borderRadius: 10,
                fontSize: 16,
                border: 'none',
                width: '100%',
                boxSizing: 'border-box',
              }}
              value={selectedDate.toISOString().split('T')[0]}
              onChange={(e) => {
                const nueva = new Date(e.target.value + 'T00:00:00');
                if (!isNaN(nueva)) {
                  setSelectedDate(nueva);
                  setFecha(nueva.toLocaleDateString('es-MX'));
                }
              }}
            />
          ) : (
            <View>
              <Pressable
                style={styles.btnFechaMovil}
                onPress={() => setMostrarPicker(true)}
              >
                <Text style={styles.btnFechaMovilTexto}>
                  {fecha ? `Cambiar Fecha 📅` : 'Seleccionar Fecha 📅'}
                </Text>
              </Pressable>

              {mostrarPicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={manejarFecha}
                  locale="es-MX"
                />
              )}
            </View>
          )}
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

        <Pressable 
          style={styles.btnCancelar} 
          onPress={() => { limpiarFormulario(); setModalVisible(false); }}
        >
          <Text style={styles.btnCancelarTexto}>X cancelar</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Formulario;

const styles = StyleSheet.create({
  titulo: { fontSize: 30, fontWeight: "600", textAlign: "center", marginTop: 30, color: "#FFF" },
  tituloBold: { fontWeight: "900" },
  campo: { marginTop: 10, marginHorizontal: 30 },
  label: { color: "#FFF", marginBottom: 10, marginTop: 15, fontSize: 20, fontWeight: "600" },
  input: { backgroundColor: "#FFF", padding: 15, borderRadius: 10, fontSize: 16, color: '#000' },
  btnFechaMovil: { backgroundColor: '#F59E0B', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 5 },
  btnFechaMovilTexto: { color: '#5827A4', fontWeight: '700', fontSize: 16 },
  formulario: { backgroundColor: "#6D28D9", flex: 1 },
  btnCancelar: { marginVertical: 30, backgroundColor: "#5827A4", marginHorizontal: 30, padding: 15, borderRadius: 10 },
  btnCancelarTexto: { color: "#FFF", textAlign: "center", fontWeight: "900", fontSize: 16, textTransform: "uppercase" },
  btnNuevaCita: { marginVertical: 50, backgroundColor: "#F59E0B", paddingVertical: 15, marginHorizontal: 30, borderRadius: 10 },
  btnNuevaCitaTexto: { color: "#5827A4", textAlign: "center", fontWeight: "900", fontSize: 16, textTransform: "uppercase" }
});