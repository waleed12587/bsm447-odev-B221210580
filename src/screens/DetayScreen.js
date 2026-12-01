import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  // استقبال البيانات عبر route.params كما هو مطلوب في شروط الواجب
  const { il } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{il.name}</Text>
      <Text>Bölge: {il.region.tr}</Text>
      <Text>Nüfus: {il.population.toLocaleString('tr-TR')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
});