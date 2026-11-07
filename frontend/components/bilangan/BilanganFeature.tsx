import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function BilanganFeature() {
  const [activeTab, setActiveTab] = useState<'bulat' | 'ganjil' | 'fibonacci' | 'prima'>('bulat');

  // 1. Bilangan Bulat (1 sampai 20) menggunakan FOR
  const getBilanganBulat = () => {
    const hasil: number[] = [];
    for (let i = 1; i <= 20; i++) {
      hasil.push(i);
    }
    return hasil;
  };

  // 2. Bilangan Ganjil (20 angka ganjil pertama) menggunakan WHILE
  const getBilanganGanjil = () => {
    const hasil: number[] = [];
    let angka = 1;
    while (hasil.length < 20) {
      hasil.push(angka);
      angka += 2;
    }
    return hasil;
  };

  // 3. Bilangan Fibonacci (20 angka pertama) menggunakan DO-WHILE
  const getFibonacci = () => {
    const hasil: number[] = [];
    let i = 0;
    let t1 = 0, t2 = 1;
    do {
      if (i === 0) {
        hasil.push(0);
      } else if (i === 1) {
        hasil.push(1);
      } else {
        let next = t1 + t2;
        t1 = t2;
        t2 = next;
        hasil.push(next);
      }
      i++;
    } while (i < 20);
    return hasil;
  };

  // 4. Bilangan Prima (20 angka prima pertama)
  const getBilanganPrima = () => {
    const hasil: number[] = [];
    let angka = 2;
    while (hasil.length < 20) {
      let isPrima = true;
      for (let j = 2; j <= Math.sqrt(angka); j++) {
        if (angka % j === 0) {
          isPrima = false;
          break;
        }
      }
      if (isPrima) {
        hasil.push(angka);
      }
      angka++;
    }
    return hasil;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DERETAN BILANGAN</Text>
      <Text style={styles.subtitle}>Menampilkan 20 Angka dengan Berbagai Logika Perulangan</Text>

      {/* Tab Navigasi Pilihan Bilangan */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveTab('bulat')}>
          {activeTab === 'bulat' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>1. Bulat (For)</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>1. Bulat (For)</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveTab('ganjil')}>
          {activeTab === 'ganjil' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>2. Ganjil (While)</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>2. Ganjil (While)</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveTab('fibonacci')}>
          {activeTab === 'fibonacci' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>3. Fibonacci</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>3. Fibonacci</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveTab('prima')}>
          {activeTab === 'prima' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>4. Prima</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>4. Prima</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Konten Kotak Hasil */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          {activeTab === 'bulat' && 'Bilangan Bulat (Menggunakan For Loop)'}
          {activeTab === 'ganjil' && 'Bilangan Ganjil (Menggunakan While Loop)'}
          {activeTab === 'fibonacci' && 'Bilangan Fibonacci (Menggunakan Do-While Loop)'}
          {activeTab === 'prima' && 'Bilangan Prima (20 Angka Pertama)'}
        </Text>

        <ScrollView contentContainerStyle={styles.resultGrid}>
          {activeTab === 'bulat' && getBilanganBulat().map((num, idx) => (
            <View key={idx} style={styles.numberBadge}><Text style={styles.numberText}>{num}</Text></View>
          ))}
          {activeTab === 'ganjil' && getBilanganGanjil().map((num, idx) => (
            <View key={idx} style={styles.numberBadge}><Text style={styles.numberText}>{num}</Text></View>
          ))}
          {activeTab === 'fibonacci' && getFibonacci().map((num, idx) => (
            <View key={idx} style={styles.numberBadge}><Text style={styles.numberText}>{num}</Text></View>
          ))}
          {activeTab === 'prima' && getBilanganPrima().map((num, idx) => (
            <View key={idx} style={styles.numberBadge}><Text style={styles.numberText}>{num}</Text></View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', alignItems: 'center', padding: 16 },
  title: { fontSize: 20, fontWeight: '900', color: '#050505', marginBottom: 4, textAlign: 'center' },
  subtitle: { fontSize: 12, color: '#9CA3AF', marginBottom: 20, textAlign: 'center' },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
    width: '100%',
    maxWidth: 620,
    borderWidth: 1,
    borderColor: '#dddad6',
  },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 6, overflow: 'hidden', paddingVertical: 10, paddingHorizontal: 2 },
  activeTabGradient: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', borderRadius: 6 },
  tabText: { color: '#6B7280', fontSize: 10, fontWeight: '700', textAlign: 'center' },
  tabTextActive: { color: '#FFFFFF', fontSize: 10, fontWeight: '900', textAlign: 'center' },
  
  card: { width: '100%', maxWidth: 620, backgroundColor: '#18181B', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', minHeight: 240 },
  cardTitle: { color: '#38BDF8', fontSize: 13, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  
  resultGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  numberBadge: { width: 45, height: 45, backgroundColor: '#27272A', borderRadius: 8, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#3F3F46' },
  numberText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
});