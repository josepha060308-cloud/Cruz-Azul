import { useCallback, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase';

export default function Perfil() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");

  // Cada vez que se abre el perfil, lee el correo del usuario actual
  useFocusEffect(
    useCallback(() => {
      setCorreo(auth.currentUser?.email ?? "");
    }, [])
  );

  const cerrarSesion = async () => {
    await signOut(auth);
    setCorreo("");
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <FontAwesome name="user-circle" size={90} color="#0B3D91" />
        <Text style={styles.label}>Correo</Text>
        <Text style={styles.correo}>{correo}</Text>
      </View>

      <TouchableOpacity style={styles.boton} onPress={cerrarSesion}>
        <Text style={styles.botonTexto}>CERRAR SESION</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF2F7', padding: 15 },
  card: { backgroundColor: 'white', borderRadius: 15, padding: 25, alignItems: 'center' },
  label: { color: '#64748B', marginTop: 15 },
  correo: { color: '#0F172A', fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  boton: { backgroundColor: '#DC2626', borderRadius: 8, padding: 15, alignItems: 'center', marginTop: 25 },
  botonTexto: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
