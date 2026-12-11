import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/firebase';

export default function Detalle() {
  const { id, origen, destino, fecha, precio } = useLocalSearchParams<{
    id: string;
    origen: string;
    destino: string;
    fecha: string;
    precio: string;
  }>();
  const router = useRouter();

  // Elimina el viaje de Firestore
  const eliminar = async () => {
    try {
      await deleteDoc(doc(db, "viajes", id));
      alert("Viaje eliminado");
      router.replace('/viajes');
    } catch (error) {
      alert("No se pudo eliminar el viaje");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.ruta}>{origen} - {destino}</Text>

        <View style={styles.fila}>
          <Text style={styles.label}>Origen</Text>
          <Text style={styles.valor}>{origen}</Text>
        </View>
        <View style={styles.fila}>
          <Text style={styles.label}>Destino</Text>
          <Text style={styles.valor}>{destino}</Text>
        </View>
        <View style={styles.fila}>
          <Text style={styles.label}>Fecha</Text>
          <Text style={styles.valor}>{fecha}</Text>
        </View>
        <View style={styles.fila}>
          <Text style={styles.label}>Precio</Text>
          <Text style={styles.valor}>S/ {precio}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.boton} onPress={eliminar}>
        <Text style={styles.botonTexto}>ELIMINAR VIAJE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF2F7', padding: 15 },
  card: { backgroundColor: 'white', borderRadius: 15, padding: 20 },
  ruta: { fontSize: 24, fontWeight: 'bold', color: '#0B3D91', textAlign: 'center', marginBottom: 15 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  label: { color: '#64748B', fontSize: 16 },
  valor: { color: '#0F172A', fontSize: 16, fontWeight: 'bold' },
  boton: { backgroundColor: '#DC2626', borderRadius: 8, padding: 15, alignItems: 'center', marginTop: 20 },
  botonTexto: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
