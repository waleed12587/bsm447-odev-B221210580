import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetayScreen({ route }) {
  const { il } = route.params;

  // 1. حساب الكثافة السكانية (عدد السكان ÷ المساحة)
  const nufusYogunlugu = il.area
    ? (il.population / il.area).toLocaleString('tr-TR', {
        maximumFractionDigits: 2,
      })
    : '0';

  // 2. ترتيب الأقضية (districts) تنازلياً حسب عدد السكان
  const siraliIlceler = [...(il.districts || [])].sort(
    (a, b) => b.population - a.population
  );

  // 3. تنفيذ القاعدة الإضافية رقم 9: زر المشاركة (Paylaş)
  const paylas = async () => {
    try {
      const mesaj =
        `${il.name} (${il.region?.tr})\n` +
        `Nüfus: ${il.population.toLocaleString('tr-TR')}\n` +
        `Yüzölçümü: ${il.area.toLocaleString('tr-TR')} km²\n` +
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
      {/* بطاقة المعلومات الأساسية */}
      <View style={styles.card}>
        <Text style={styles.title}>{il.name}</Text>
        <Text style={styles.subtitle}>{il.region?.tr} Bölgesi</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nüfus:</Text>
          <Text style={styles.value}>
            {il.population.toLocaleString('tr-TR')}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Yüzölçümü (Alan):</Text>
          <Text style={styles.value}>
            {il.area.toLocaleString('tr-TR')} km²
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

      {/* زر المشاركة (Ek Kural 9) */}
      <TouchableOpacity style={styles.shareButton} onPress={paylas}>
        <Ionicons name="share-social-outline" size={20} color="#fff" />
        <Text style={styles.shareButtonText}>Paylaş</Text>
      </TouchableOpacity>

      {/* قائمة الأقضية مرتبة حسب السكان */}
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
              {ilce.population.toLocaleString('tr-TR')}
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
  shareButton: {
    flexDirection: 'row',
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    elevation: 2,
  },
  shareButtonText: {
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