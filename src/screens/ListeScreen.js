import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ListeScreen({ navigation }) {
  const [iller, setIller] = useState([]);
  const [aramaMetni, setAramaMetni] = useState('');
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    verileriGetir();
  }, []);

  const verileriGetir = async () => {
    try {
      const response = await fetch('https://api.turkiyeapi.dev/v1/provinces');
      const json = await response.json();

      const doguAnadoluIlleri = json.data.filter(
        (il) => il.region && il.region.tr.includes('Doğu Anadolu')
      );

      setIller(doguAnadoluIlleri);
    } catch (error) {
      console.error('Veri çekme hatası:', error);
    } finally {
      setYukleniyor(false);
    }
  };

  // تصفية القائمة بناءً على نص البحث دون حساسية لحالة الأحرف (مع دعم الحروف التركية)
  const filtrelenmisIller = iller.filter((il) =>
    il.name
      .toLocaleLowerCase('tr-TR')
      .includes(aramaMetni.toLocaleLowerCase('tr-TR'))
  );

  if (yukleniyor) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>İller yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* مربع البحث */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="İl ara... (örn: Erzurum, Van)"
          value={aramaMetni}
          onChangeText={setAramaMetni}
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={filtrelenmisIller}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detay', { il: item })}
          >
            <Text style={styles.ilAdi}>{item.name}</Text>
            <Text style={styles.bilgi}>Bölge: {item.region.tr}</Text>
            <Text style={styles.bilgi}>
              Nüfus: {item.population.toLocaleString('tr-TR')}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#555' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    elevation: 2,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 44, fontSize: 16, color: '#222' },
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