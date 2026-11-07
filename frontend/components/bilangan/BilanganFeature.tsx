import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function BilanganFeature() {
  const [aktifTab, setAktifTab] = useState<'for' | 'while' | 'dowhile' | 'prima'>('for');

  // 1. Deretan Bilangan Bulat (menggunakan logika for)
  const getBilanganBulat = () => {
    let hasil = [];
    for (let i = 1; i <= 20; i++) {
      hasil.push(i);
    }
    return hasil.join(', ');
  };

  // 2. Deretan Bilangan Ganjil (menggunakan logika while)
  const getBilanganGanjil = () => {
    let hasil = [];
    let i = 1;
    let count = 0;
    while (count < 20) {
      if (i % 2 !== 0) {
        hasil.push(i);
        count++;
      }
      i++;
    }
    return hasil.join(', ');
  };

  // 3. Deretan Bilangan Fibonacci (simulasi do-while)
  const getFibonacci = () => {
    let hasil = [];
    let a = 0, b = 1;
    let count = 0;
    do {
      hasil.push(a);
      let next = a + b;
      a = b;
      b = next;
      count++;
    } while (count < 20);
    return hasil.join(', ');
  };

  // 4. Deretan Bilangan Prima
  const getBilanganPrima = () => {
    let hasil = [];
    let num = 2;
    while (hasil.length < 20) {
      let isPrima = true;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
          isPrima = false;
          break;
        }
      }
      if (isPrima) {
        hasil.push(num);
      }
      num++;
    }
    return hasil.join(', ');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LOGIKA DERETAN BILANGAN</Text>
      <Text style={styles.subtitle}>Menampilkan 20 angka dengan berbagai metode perulangan</Text>

      {/* Tombol Tab Navigasi Jenis Bilangan */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, aktifTab === 'for' && styles.tabActive]} 
          onPress={() => setAktifTab('for')}
        >
          <Text style={[styles.tabText, aktifTab === 'for' && styles.tabTextActive]}>For (Bulat)</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, aktifTab === 'while' && styles.tabActive]} 
          onPress={() => setAktifTab('while')}
        >
          <Text style={[styles.tabText, aktifTab === 'while' && styles.tabTextActive]}>While (Ganjil)</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, aktifTab === 'dowhile' && styles.tabActive]} 
          onPress={() => setAktifTab('dowhile')}
        >
          <Text style={[styles.tabText, aktifTab === 'dowhile' && styles.tabTextActive]}>Do-While (Fibo)</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, aktifTab === 'prima' && styles.tabActive]} 
          onPress={() => setAktifTab('prima')}
        >
          <Text style={[styles.tabText, aktifTab === 'prima' && styles.tabTextActive]}>Prima</Text>
        </TouchableOpacity>
      </View>

      {/* Kotak Hasil Tampilan */}
      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>
          {aktifTab === 'for' && 'Deretan 20 Bilangan Bulat (For Loop)'}
          {aktifTab === 'while' && 'Deretan 20 Bilangan Ganjil (While Loop)'}
          {aktifTab === 'dowhile' && 'Deretan 20 Angka Fibonacci (Do-While Loop)'}
          {aktifTab === 'prima' && 'Deretan 20 Bilangan Prima'}
        </Text>
        <Text style={styles.resultText}>
          {aktifTab === 'for' && getBilanganBulat()}
          {aktifTab === 'while' && getBilanganGanjil()}
          {aktifTab === 'dowhile' && getFibonacci()}
          {aktifTab === 'prima' && getBilanganPrima()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#121212',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 6,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  tabActive: {
    backgroundColor: '#FF1236',
    borderColor: '#FF1236',
  },
  tabText: {
    color: '#A0A0A0',
    fontSize: 11,
    fontWeight: 'bold',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  resultBox: {
    backgroundColor: '#1A1A1A',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  resultTitle: {
    color: '#FF1236',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'monospace',
  },
});