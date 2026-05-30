import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import { Modal } from 'react-native'
import { SafeAreaView, ScrollView, TextInput } from 'react-native-web'

const formulario = () => {
    const [id, setId]=useState('');
    const [paciente, setPaciente]=useState('');
  return (

    <Modal>
        <SafeAreaView>
            <ScrollView>
                <Text>Nueva cita</Text>
                <Pressable>
                    <Text>X cancelar</Text>
                </Pressable>
                <View>
                    <Text>Nombre del paciente</Text>

                    <TextInput>

                    </TextInput>
                </View>
                <Pressable>
                    <Text>Guardar</Text>
                </Pressable>

            </ScrollView>
        </SafeAreaView>
    </Modal>
  )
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

export default formulario