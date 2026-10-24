import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { WARNA } from '../theme';

export default function BranchingFeature() {
  const [activeTab, setActiveTab] = useState<'if_else' | 'nested_if' | 'switch_case'>('if_else');

  // State untuk Soal 1 (If-Else: Maksimal & Minimal)
  const [bil1, setBil1] = useState('');
  const [bil2, setBil2] = useState('');
  const [hasilIfElse, setHasilIfElse] = useState<{ max: number; min: number } | null>(null);

  // State untuk Soal 2 & 3 (Nested IF & Switch-Case: Diskon Pembelian)
  const [totalBelanja, setTotalBelanja] = useState('');
  const [hasilDiskon, setHasilDiskon] = useState<{
    subtotal: number;
    persenDiskon: number;
    besarDiskon: number;
    totalBayar: number;
  } | null>(null);

  // 1. Logika IF-ELSE (Maksimal & Minimal 2 Bilangan)
  const hitungMaxMin = () => {
    const a = parseFloat(bil1);
    const b = parseFloat(bil2);
    if (isNaN(a) || isNaN(b)) return;

    let max, min;
    if (a > b) {
      max = a;
      min = b;
    } else {
      max = b;
      min = a;
    }
    setHasilIfElse({ max, min });
  };

  // 2. Logika Nested IF (Diskon Pembelian)
  const hitungNestedIf = () => {
    const belanja = parseFloat(totalBelanja);
    if (isNaN(belanja)) return;

    let diskonPersen = 0;
    if (belanja >= 1500000) {
      diskonPersen = 30;
    } else {
      if (belanja >= 1000000) {
        diskonPersen = 20;
      } else {
        if (belanja >= 500000) {
          diskonPersen = 10;
        } else {
          diskonPersen = 0;
        }
      }
    }

    const besarDiskon = (belanja * diskonPersen) / 100;
    const totalBayar = belanja - besarDiskon;

    setHasilDiskon({
      subtotal: belanja,
      persenDiskon: diskonPersen,
      besarDiskon,
      totalBayar,
    });
  };

  // 3. Logika Switch-Case (Diskon Pembelian berdasarkan rentang kase)
  const hitungSwitchCase = () => {
    const belanja = parseFloat(totalBelanja);
    if (isNaN(belanja)) return;

    // Menentukan kategori case berdasarkan rentang harga
    let kategori = '';
    if (belanja >= 1500000) kategori = ' TIER_1';
    else if (belanja >= 1000000) kategori = 'TIER_2';
    else if (belanja >= 500000) kategori = 'TIER_3';
    else kategori = 'TIER_4';

    let diskonPersen = 0;
    switch (kategori) {
      case 'TIER_1':
        diskonPersen = 30;
        break;
      case 'TIER_2':
        diskonPersen = 20;
        break;
      case 'TIER_3':
        diskonPersen = 10;
        break;
      case 'TIER_4':
      default:
        diskonPersen = 0;
        break;
    }

    const besarDiskon = (belanja * diskonPersen) / 100;
    const totalBayar = belanja - besarDiskon;

    setHasilDiskon({
      subtotal: belanja,
      persenDiskon,
      besarDiskon,
      totalBayar,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER FITUR */}
      <View style={styles.headerBox}>
        <Text style={styles.title}>BRANCHING FEATURE</Text>
      </View>

      {/* SUB-TAB PILIHAN SOAL */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'if_else' && styles.activeTab]}
          onPress={() => {
            setActiveTab('if_else');
            setHasilIfElse(null);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'if_else' && styles.activeTabText]}>
            1. If - Else (Max/Min)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'nested_if' && styles.activeTab]}
          onPress={() => {
            setActiveTab('nested_if');
            setHasilDiskon(null);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'nested_if' && styles.activeTabText]}>
            2. Nested IF (Diskon)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'switch_case' && styles.activeTab]}
          onPress={() => {
            setActiveTab('switch_case');
            setHasilDiskon(null);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'switch_case' && styles.activeTabText]}>
            3. Switch-Case (Diskon)
          </Text>
        </TouchableOpacity>
      </View>

      {/* KONTEN SOAL 1: IF-ELSE (MAX & MIN) */}
      {activeTab === 'if_else' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Penentuan Nilai Maksimal & Minimal (If-Else)</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Masukkan Bilangan Pertama:</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Contoh: 45"
              placeholderTextColor="#666"
              value={bil1}
              onChangeText={setBil1}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Masukkan Bilangan Kedua:</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Contoh: 80"
              placeholderTextColor="#666"
              value={bil2}
              onChangeText={setBil2}
            />
          </View>

          <TouchableOpacity style={styles.submitBtn} onPress={hitungMaxMin}>
            <Text style={styles.submitBtnText}>Cek Nilai Max & Min</Text>
          </TouchableOpacity>

          {hasilIfElse && (
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>Hasil Perbandingan (If-Else):</Text>
              <Text style={styles.resultText}>🟢 Nilai Maksimal : {hasilIfElse.max}</Text>
              <Text style={styles.resultText}>🔵 Nilai Minimal : {hasilIfElse.min}</Text>
            </View>
          )}
        </View>
      )}

      {/* KONTEN SOAL 2: NESTED IF (DISKON) */}
      {activeTab === 'nested_if' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Penentuan Diskon Pembelian (Nested IF)</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Total Pembelian (Rp):</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Contoh: 1200000"
              placeholderTextColor="#666"
              value={totalBelanja}
              onChangeText={setTotalBelanja}
            />
          </View>

          <TouchableOpacity style={styles.submitBtn} onPress={hitungNestedIf}>
            <Text style={styles.submitBtnText}>Hitung Diskon (Nested IF)</Text>
          </TouchableOpacity>

          {hasilDiskon && (
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>Rincian Pembayaran (Nested IF):</Text>
              <Text style={styles.resultText}>• Pembelian Sebelum Diskon : Rp {hasilDiskon.subtotal.toLocaleString('id-ID')}</Text>
              <Text style={styles.resultText}>• Besaran Diskon ({hasilDiskon.persenDiskon}%) : Rp {hasilDiskon.besarDiskon.toLocaleString('id-ID')}</Text>
              <Text style={[styles.resultText, { color: '#00FF66', fontWeight: 'bold' }]}>
                • Total yang Harus Dibayar : Rp {hasilDiskon.totalBayar.toLocaleString('id-ID')}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* KONTEN SOAL 3: SWITCH CASE (DISKON) */}
      {activeTab === 'switch_case' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Penentuan Diskon Pembelian (Switch-Case)</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Total Pembelian (Rp):</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Contoh: 1600000"
              placeholderTextColor="#666"
              value={totalBelanja}
              onChangeText={setTotalBelanja}
            />
          </View>

          <TouchableOpacity style={styles.submitBtn} onPress={hitungSwitchCase}>
            <Text style={styles.submitBtnText}>Hitung Diskon (Switch-Case)</Text>
          </TouchableOpacity>

          {hasilDiskon && (
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>Rincian Pembayaran (Switch-Case):</Text>
              <Text style={styles.resultText}>• Pembelian Sebelum Diskon : Rp {hasilDiskon.subtotal.toLocaleString('id-ID')}</Text>
              <Text style={styles.resultText}>• Besaran Diskon ({hasilDiskon.persenDiskon}%) : Rp {hasilDiskon.besarDiskon.toLocaleString('id-ID')}</Text>
              <Text style={[styles.resultText, { color: '#00FF66', fontWeight: 'bold' }]}>
                • Total yang Harus Dibayar : Rp {hasilDiskon.totalBayar.toLocaleString('id-ID')}
              </Text>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 700, alignSelf: 'center', padding: 16 },
  headerBox: { marginBottom: 20, alignItems: 'center' },
  title: { 
    fontSize: 20, 
    fontWeight: '900', 
    color: WARNA.teks, 
    letterSpacing: 1 
  },
  tabContainer: { flexDirection: 'row', gap: 6, marginBottom: 20, justifyContent: 'center', flexWrap: 'wrap' },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#333',
  },
  activeTab: { backgroundColor: '#FF1236', borderColor: '#FF1236' },
  tabText: { color: '#888', fontWeight: '700', fontSize: 11 },
  activeTabText: { color: '#FFF' },
  card: {
    backgroundColor: '#181818',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 20,
  },
  cardTitle: { color: '#FFF', fontSize: 15, fontWeight: '800', marginBottom: 16 },
  inputGroup: { marginBottom: 14 },
  label: { color: '#AAA', fontSize: 12, marginBottom: 6, fontWeight: '600' },
  input: {
    backgroundColor: '#242424',
    color: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: '#FF1236',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: { color: '#FFF', fontWeight: '900', fontSize: 13, letterSpacing: 0.5 },
  resultCard: {
    backgroundColor: '#121212',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 18, 54, 0.3)',
    marginTop: 16,
  },
  resultTitle: { color: '#FF1236', fontSize: 13, fontWeight: '800', marginBottom: 8 },
  resultText: { color: '#FFF', fontSize: 13, marginBottom: 4, fontWeight: '600' },
});