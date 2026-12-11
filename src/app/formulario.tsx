import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase';

export default function Formulario() {
  const router = useRouter();
  const [origen, setOrigen] = useState("Lima");
  const [destino, setDestino] = useState("");
  const [fecha, setFecha] = useState("");
  const [precio, setPrecio] = useState("");

  // Guarda el viaje en Firestore (coleccion "viajes")
  const guardar = async () => {
    if (origen == "" || destino == "" || fecha == "" || precio == "") {
      alert("Completa todos los campos");
      return;
    }
    try {
      await addDoc(collection(db, "viajes"), {
        usuario: auth.currentUser?.uid,
        correo: auth.currentUser?.email,
        origen: origen.trim(),
        destino: destino.trim(),
        fecha: fecha.trim(),
        precio: Number(precio),
      });
      alert("Viaje registrado");
      router.replace('/viajes');
    } catch (error) {
      alert("No se pudo registrar el viaje");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Datos del viaje</Text>

        <Text style={styles.label}>Origen</Text>
        <TextInput style={styles.input} placeholder="Ej: Lima" value={origen} onChangeText={setOrigen} />

        <Text style={styles.label}>Destino</Text>
        <TextInput style={styles.input} placeholder="Ej: Arequipa" value={destino} onChangeText={setDestino} />

        <Text style={styles.label}>Fecha</Text>
        <TextInput style={styles.input} placeholder="Ej: 10/12/2026" value={fecha} onChangeText={setFecha} />

        <Text style={styles.label}>Precio (S/)</Text>
        <TextInput style={styles.input} placeholder="Ej: 80" keyboardType="numeric" value={precio} onChangeText={setPrecio} />

        <TouchableOpacity style={styles.boton} onPress={guardar}>
          <Text style={styles.botonTexto}>GUARDAR VIAJE</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF2F7', padding: 15 },
  card: { backgroundColor: 'white', borderRadius: 15, padding: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#0B3D91', marginBottom: 10 },
  label: { fontWeight: 'bold', color: '#334155', marginTop: 12, marginBottom: 5 },
  input: { backgroundColor: '#F1F5F9', borderRadius: 8, padding: 12, fontSize: 15 },
  boton: { backgroundColor: '#0B3D91', borderRadius: 8, padding: 15, alignItems: 'center', marginTop: 25 },
  botonTexto: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
