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
  /* Uygulama durumlarını (State) tutan değişkenler */
  const [iller, setIller] = useState([]);
  const [aramaMetni, setAramaMetni] = useState('');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  /* Ekran ilk açıldığında API'den verileri bir kez çeker */
  useEffect(() => {
    verileriGetir();
  }, []);

  /* Türkiye API'den illeri çeken ve Doğu Anadolu bölgesini filtreleyen fonksiyon */
  const verileriGetir = async () => {
    setYukleniyor(true);
    setHata(null);
    try {
      const response = await fetch('https://api.turkiyeapi.dev/v1/provinces');
      if (!response.ok) {
        throw new Error('Sunucu yanıt vermedi');
      }
      const json = await response.json();

      /* Sadece Doğu Anadolu bölgesine ait iller filtreleniyor */
      const doguAnadoluIlleri = json.data.filter(
        (il) => il.region && il.region.tr.includes('Doğu Anadolu')
      );

      setIller(doguAnadoluIlleri);
    } catch (error) {
      setHata('Veriler yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  };

  /* Arama kutusuna yazılan metne göre büyük/küçük harf duyarsız filtreleme */
  const filtrelenmisIller = iller.filter((il) =>
    il.name
      .toLocaleLowerCase('tr-TR')
      .includes(aramaMetni.toLocaleLowerCase('tr-TR'))
  );

  /* Veriler yüklenirken dönen yükleme göstergesi */
  if (yukleniyor) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>İller yükleniyor...</Text>
      </View>
    );
  }

  /* İnternet veya API hatası durumunda gösterilen hata ekranı */
  if (hata) {
    return (
      <View style={styles.center}>
        <Ionicons name="cloud-offline-outline" size={48} color="#dc3545" />
        <Text style={styles.errorText}>{hata}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={verileriGetir}>
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Arama kutusu ve temizleme butonu */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="İl ara... (örn: Erzurum, Van)"
          value={aramaMetni}
          onChangeText={setAramaMetni}
          autoCorrect={false}
        />
        {aramaMetni.length > 0 && (
          <TouchableOpacity onPress={() => setAramaMetni('')}>
            <Ionicons name="close-circle" size={20} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filtrelenmiş illeri listeleyen FlatList bileşeni */}
      <FlatList
        data={filtrelenmisIller}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <View style={styles.emptySearch}>
            <Text style={styles.emptySearchText}>Sonuç bulunamadı</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detay', { il: item })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.ilAdi}>{item.name}</Text>
              <Ionicons name="chevron-forward" size={20} color="#007AFF" />
            </View>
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
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, fontSize: 16, color: '#555' },
  errorText: {
    marginTop: 12,
    marginBottom: 16,
    fontSize: 16,
    color: '#dc3545',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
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
  emptySearch: { alignItems: 'center', marginTop: 40 },
  emptySearchText: { fontSize: 16, color: '#777' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ilAdi: { fontSize: 18, fontWeight: 'bold', color: '#222' },
  bilgi: { fontSize: 14, color: '#666', marginTop: 2 },
});