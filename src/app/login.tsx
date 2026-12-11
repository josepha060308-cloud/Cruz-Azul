import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebase';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Iniciar sesion con un usuario que ya existe
  const ingresar = async () => {
    if (email == "" || password == "") {
      alert("Completa el correo y la contraseña");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword("");
      router.replace("/viajes");
    } catch (error) {
      alert("Correo o contraseña incorrectos");
    }
  };

  // Crear un usuario nuevo (aparece en Firebase > Authentication)
  const registrar = async () => {
    if (email == "" || password == "") {
      alert("Completa el correo y la contraseña");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      alert("Usuario creado correctamente");
      setPassword("");
      router.replace("/viajes");
    } catch (error) {
      alert("No se pudo crear el usuario (la contraseña debe tener minimo 6 caracteres)");
    }
  };

  return (
    <View style={styles.container}>
      <FontAwesome name="bus" size={60} color="white" />
      <Text style={styles.titulo}>CRUZ AZUL</Text>
      <Text style={styles.subtitulo}>Registro de viajes</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Correo</Text>
        <TextInput
          style={styles.input}
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="Minimo 6 caracteres"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.boton} onPress={ingresar}>
          <Text style={styles.botonTexto}>INGRESAR</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonBorde} onPress={registrar}>
          <Text style={styles.botonBordeTexto}>CREAR CUENTA</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B3D91', justifyContent: 'center', alignItems: 'center', padding: 25 },
  titulo: { fontSize: 30, fontWeight: 'bold', color: 'white', marginTop: 10 },
  subtitulo: { fontSize: 16, color: '#BFDBFE', marginBottom: 25 },
  card: { backgroundColor: 'white', borderRadius: 15, padding: 20, width: '100%' },
  label: { fontWeight: 'bold', color: '#334155', marginTop: 10, marginBottom: 5 },
  input: { backgroundColor: '#F1F5F9', borderRadius: 8, padding: 12, fontSize: 15 },
  boton: { backgroundColor: '#0B3D91', borderRadius: 8, padding: 15, alignItems: 'center', marginTop: 25 },
  botonTexto: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  botonBorde: { borderWidth: 1, borderColor: '#0B3D91', borderRadius: 8, padding: 15, alignItems: 'center', marginTop: 12 },
  botonBordeTexto: { color: '#0B3D91', fontWeight: 'bold', fontSize: 16 },
});
