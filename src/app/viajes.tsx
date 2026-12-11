import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase';

export default function Viajes() {
  const router = useRouter();
  const [viajes, setViajes] = useState<any[]>([]);

  // Lee de Firestore los viajes del usuario que inicio sesion
  const cargarViajes = async () => {
    try {
      const consulta = query(collection(db, "viajes"), where("usuario", "==", auth.currentUser?.uid));
      const resultado = await getDocs(consulta);
      const lista: any[] = [];
      resultado.forEach((doc) => {
        lista.push({ id: doc.id, ...doc.data() });
      });
      setViajes(lista);
    } catch (error) {
      console.log("ERROR AL LEER VIAJES", error);
    }
  };

  // Se ejecuta cada vez que se abre esta pantalla
  useFocusEffect(
    useCallback(() => {
      cargarViajes();
    }, [])
  );

  const verDetalle = (viaje: any) => {
    router.push({
      pathname: '/detalle',
      params: { id: viaje.id, origen: viaje.origen, destino: viaje.destino, fecha: viaje.fecha, precio: viaje.precio },
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.boton} onPress={() => router.push('/formulario')}>
        <Text style={styles.botonTexto}>+ REGISTRAR VIAJE</Text>
      </TouchableOpacity>

      <FlatList
        data={viajes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.vacio}>No hay viajes registrados</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => verDetalle(item)}>
            <Text style={styles.ruta}>{item.origen} - {item.destino}</Text>
            <Text style={styles.texto}>Fecha: {item.fecha}</Text>
            <Text style={styles.precio}>S/ {item.precio}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF2F7', padding: 15 },
  boton: { backgroundColor: '#0B3D91', borderRadius: 10, padding: 15, alignItems: 'center', marginBottom: 15 },
  botonTexto: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: 'white', borderRadius: 10, padding: 15, marginBottom: 12, borderLeftWidth: 5, borderLeftColor: '#0B3D91' },
  ruta: { fontSize: 18, fontWeight: 'bold', color: '#0F172A' },
  texto: { color: '#475569', marginTop: 4 },
  precio: { color: '#0B3D91', fontWeight: 'bold', fontSize: 16, marginTop: 4 },
  vacio: { color: '#64748B', textAlign: 'center', marginTop: 40 },
});
