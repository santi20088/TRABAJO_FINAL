import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const PRECIO = 18000; // number, no string: evita errores al calcular el total

const formatoCOP = (valor: number) => valor.toLocaleString('es-CO');

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState<number>(0);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.titulo}>
        Mi App de Pedidos
      </ThemedText>

      {/* Tarjeta de producto */}
      <ThemedView style={styles.card}>
        <ThemedText type="defaultSemiBold">Hamburguesa Clásica</ThemedText>
        <ThemedText style={styles.precio}>$ {formatoCOP(PRECIO)} COP</ThemedText>

        <ThemedView style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad((c) => Math.max(0, c - 1))}>
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </TouchableOpacity>

          <ThemedText type="defaultSemiBold" style={styles.cantidadTexto}>
            {cantidad}
          </ThemedText>

          <TouchableOpacity style={styles.boton} onPress={() => setCantidad((c) => c + 1)}>
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>

      {/* Resumen del pedido */}
      <ThemedView style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {formatoCOP(cantidad * PRECIO)} COP</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { marginBottom: 20, textAlign: 'center' },
  card: {
    padding: 20,
    borderRadius: 10,
    width: '100%',
    maxWidth: 480,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  precio: { fontSize: 16, opacity: 0.7, marginVertical: 10 },
  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: 'transparent',
  },
  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cantidadTexto: { fontSize: 18, marginHorizontal: 10 },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    maxWidth: 480,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#2e7d32',
  },
});
