import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

/* AsyncStorage anahtarı (DetayScreen ile aynı olmalıdır) */
const STORAGE_KEY = '@kaydedilen_iller';

export default function KaydedilenlerScreen({ navigation }) {
  const [kaydedilenler, setKaydedilenler] = useState([]);

  /* Bu sekmeye her geçiş yapıldığında kayıtlı veriler yeniden okunur */
  useFocusEffect(
    useCallback(() => {
      kaydedilenleriGetir();
    }, [])
  );

  /* AsyncStorage'dan kaydedilen illeri okuyan fonksiyon */
  const kaydedilenleriGetir = async () => {
    try {
      const veri = await AsyncStorage.getItem(STORAGE_KEY);
      if (veri !== null) {
        setKaydedilenler(JSON.parse(veri));
      } else {
        setKaydedilenler([]);
      }
    } catch (error) {
      console.error('Kaydedilenleri okuma hatası:', error);
    }
  };

  /* Henüz hiçbir il kaydedilmemişse boş durum mesajı gösterilir */
  if (kaydedilenler.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="bookmark-outline" size={48} color="#999" />
        <Text style={styles.emptyText}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Kaydedilen illeri listeleyen FlatList */}
      <FlatList
        data={kaydedilenler}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detay', { il: item })}
          >
            <Text style={styles.ilAdi}>{item.name}</Text>
            <Text style={styles.bilgi}>Bölge: {item.region?.tr}</Text>
            <Text style={styles.bilgi}>
              Nüfus: {item.population?.toLocaleString('tr-TR')}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 12 },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyText: { fontSize: 16, color: '#777', marginTop: 10 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  ilAdi: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  bilgi: { fontSize: 14, color: '#666', marginTop: 2 },
});