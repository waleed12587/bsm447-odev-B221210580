import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

/* AsyncStorage üzerinde verilerin saklanacağı anahtar ismi */
const STORAGE_KEY = '@kaydedilen_iller';

export default function DetayScreen({ route }) {
  /* Liste veya Kaydedilenler ekranından gönderilen il verisi alınıyor */
  const { il } = route.params;
  const [kayitliMi, setKayitliMi] = useState(false);

  /* Ekran açıldığında bu ilin daha önce kaydedilip kaydedilmediği kontrol ediliyor */
  useEffect(() => {
    kayitDurumunuKontrolEt();
  }, []);

  /* Cihaz hafızasından kayıtlı illeri okuyup mevcut ili kontrol eden fonksiyon */
  const kayitDurumunuKontrolEt = async () => {
    try {
      const mevcutVeri = await AsyncStorage.getItem(STORAGE_KEY);
      if (mevcutVeri !== null) {
        const liste = JSON.parse(mevcutVeri);
        const varMi = liste.some((item) => item.id === il.id);
        setKayitliMi(varMi);
      }
    } catch (error) {
      console.error('Okuma hatası:', error);
    }
  };

  /* İli kalıcı hafızaya ekleyen veya hafızadan çıkaran fonksiyon */
  const kaydetVeyaCikar = async () => {
    try {
      const mevcutVeri = await AsyncStorage.getItem(STORAGE_KEY);
      let liste = mevcutVeri ? JSON.parse(mevcutVeri) : [];

      if (kayitliMi) {
        /* İl zaten kayıtlıysa listeden çıkarılır */
        liste = liste.filter((item) => item.id !== il.id);
        setKayitliMi(false);
      } else {
        /* İl kayıtlı değilse listeye eklenir */
        liste.push(il);
        setKayitliMi(true);
      }

      /* Güncel liste JSON metnine dönüştürülerek AsyncStorage'a kaydedilir */
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
    } catch (error) {
      console.error('Kaydetme hatası:', error);
    }
  };

  /* Nüfus yoğunluğu hesaplaması (Nüfus / Yüzölçümü) */
  const nufusYogunlugu = il.area
    ? (il.population / il.area).toLocaleString('tr-TR', {
        maximumFractionDigits: 2,
      })
    : '0';

  /* İlçeler dizisinin kopyası alınıp nüfusa göre büyükten küçüğe sıralanıyor */
  const siraliIlceler = [...(il.districts || [])].sort(
    (a, b) => b.population - a.population
  );

  /* Ek Kural 9: İl bilgilerini telefonun yerel paylaşım menüsüyle paylaşma */
  const paylas = async () => {
    try {
      const mesaj =
        `${il.name} (${il.region?.tr})\n` +
        `Nüfus: ${il.population?.toLocaleString('tr-TR')}\n` +
        `Yüzölçümü: ${il.area?.toLocaleString('tr-TR')} km²\n` +
        `Nüfus Yoğunluğu: ${nufusYogunlugu} kişi/km²\n` +
        `Rakım: ${il.altitude} m`;

      await Share.share({
        message: mesaj,
        title: il.name,
      });
    } catch (error) {
      console.error('Paylaşım hatası:', error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* İlin temel istatistik bilgilerini gösteren kart */}
      <View style={styles.card}>
        <Text style={styles.title}>{il.name}</Text>
        <Text style={styles.subtitle}>{il.region?.tr} Bölgesi</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nüfus:</Text>
          <Text style={styles.value}>
            {il.population?.toLocaleString('tr-TR')}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Yüzölçümü (Alan):</Text>
          <Text style={styles.value}>
            {il.area?.toLocaleString('tr-TR')} km²
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Nüfus Yoğunluğu:</Text>
          <Text style={styles.value}>{nufusYogunlugu} kişi/km²</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Rakım (Yükseklik):</Text>
          <Text style={styles.value}>
            {il.altitude?.toLocaleString('tr-TR')} m
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Denize Kıyısı Var mı?:</Text>
          <Text style={styles.value}>{il.isCoastal ? 'Evet' : 'Hayır'}</Text>
        </View>

        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <Text style={styles.label}>Büyükşehir mi?:</Text>
          <Text style={styles.value}>
            {il.isMetropolitan ? 'Evet' : 'Hayır'}
          </Text>
        </View>
      </View>

      {/* Kaydet / Çıkar ve Paylaş butonları */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: kayitliMi ? '#dc3545' : '#007AFF' },
          ]}
          onPress={kaydetVeyaCikar}
        >
          <Ionicons
            name={kayitliMi ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color="#fff"
          />
          <Text style={styles.buttonText}>
            {kayitliMi ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#28a745' }]}
          onPress={paylas}
        >
          <Ionicons name="share-social-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Paylaş</Text>
        </TouchableOpacity>
      </View>

      {/* Nüfusa göre sıralanmış ilçeler listesi */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          İlçeler ({siraliIlceler.length}) - Nüfusa Göre Sıralı
        </Text>

        {siraliIlceler.map((ilce, index) => (
          <View key={ilce.id || index} style={styles.districtRow}>
            <Text style={styles.districtName}>
              {index + 1}. {ilce.name}
            </Text>
            <Text style={styles.districtPop}>
              {ilce.population?.toLocaleString('tr-TR')}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 14, paddingBottom: 30 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  subtitle: { fontSize: 15, color: '#007AFF', marginBottom: 14, marginTop: 2 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: { fontSize: 15, color: '#555', fontWeight: '500' },
  value: { fontSize: 15, color: '#111', fontWeight: 'bold' },
  buttonGroup: {
    gap: 10,
    marginBottom: 14,
  },
  actionButton: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  districtRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  districtName: { fontSize: 15, color: '#333' },
  districtPop: { fontSize: 15, color: '#666', fontWeight: '600' },
});