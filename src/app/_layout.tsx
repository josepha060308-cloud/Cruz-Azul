import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#0B3D91' },
        headerTintColor: 'white',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Drawer.Screen
        name="login"
        options={{
          title: 'LOGIN',
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="viajes"
        options={{ drawerLabel: 'Viajes', title: 'VIAJES' }}
      />
      <Drawer.Screen
        name="formulario"
        options={{ title: 'REGISTRAR VIAJE', drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="detalle"
        options={{ title: 'DETALLE DEL VIAJE', drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="perfil"
        options={{ drawerLabel: 'Perfil', title: 'PERFIL' }}
      />
    </Drawer>
  );
}
