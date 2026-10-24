import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function BranchingFeature() {
  const [activeSubTab, setActiveSubTab] = useState<
    "maxmin" | "nested" | "switch"
  >("maxmin");

  // State untuk IF Max-Min
  const [bil1, setBil1] = useState("");
  const [bil2, setBil2] = useState("");
  const [resultMaxMin, setResultMaxMin] = useState<any>(null);

  // State untuk Nested IF & Switch Case Diskon
  const [totalBelanja, setTotalBelanja] = useState("");
  const [resultDiskon, setResultDiskon] = useState<any>(null);

  const handleMaxMin = async () => {
    try {
      const response = await fetch(
        "http://localhost:8000/api/v1/branching/max-min",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bil1: parseFloat(bil1) || 0,
            bil2: parseFloat(bil2) || 0,
          }),
        },
      );
      const data = await response.json();
      setResultMaxMin(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDiskon = async (endpoint: string) => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/v1/branching/${endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            total_pembelian: parseFloat(totalBelanja) || 0,
          }),
        },
      );
      const data = await response.json();
      setResultDiskon(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Branching</Text>
      <Text style={styles.subtitle}>
        Cascading - IF, Nested IF & Switch-Case
      </Text>

      {/* Bingkai Satu Panjang (Segmented Container) */}
      <View style={styles.tabContainer}>
        {/* Tombol 1: Cascading IF */}
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveSubTab("maxmin")}
          activeOpacity={0.9}
        >
          {activeSubTab === "maxmin" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive} numberOfLines={1}>
                Cascading IF (Min-Max Value)
              </Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText} numberOfLines={1}>
              Cascading IF (Min-Max Value)
            </Text>
          )}
        </TouchableOpacity>

        {/* Tombol 2: Nested IF */}
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveSubTab("nested")}
          activeOpacity={0.9}
        >
          {activeSubTab === "nested" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive} numberOfLines={1}>
                Nested IF (Discount)
              </Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText} numberOfLines={1}>
              Nested IF (Discount)
            </Text>
          )}
        </TouchableOpacity>

        {/* Tombol 3: Switch-Case */}
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveSubTab("switch")}
          activeOpacity={0.9}
        >
          {activeSubTab === "switch" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive} numberOfLines={1}>
                Switch-Case (Discount)
              </Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText} numberOfLines={1}>
              Switch-Case (Discount)
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Konten 1: IF Max-Min */}
      {activeSubTab === "maxmin" && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Menentukan Nilai Maksimal & Minimal (Cascading IF)
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan Bilangan Pertama"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={bil1}
            onChangeText={setBil1}
          />
          <TextInput
            style={styles.input}
            placeholder="Masukkan Bilangan Kedua"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={bil2}
            onChangeText={setBil2}
          />
          <TouchableOpacity style={styles.button} onPress={handleMaxMin}>
            <Text style={styles.buttonText}>Cek Nilai Max & Min</Text>
          </TouchableOpacity>

          {resultMaxMin && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>
                Maksimal: {resultMaxMin.nilai_maksimal}
              </Text>
              <Text style={styles.resultText}>
                Minimal: {resultMaxMin.nilai_minimal}
              </Text>
              <Text style={styles.infoText}>{resultMaxMin.keterangan}</Text>
            </View>
          )}
        </View>
      )}

      {/* Konten 2: Nested IF Diskon */}
      {activeSubTab === "nested" && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Menentukan Diskon dengan (Nested IF)
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan Total Pembelian (Rp)"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={totalBelanja}
            onChangeText={setTotalBelanja}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleDiskon("nested-if")}
          >
            <Text style={styles.buttonText}>Hitung Diskon (Nested IF)</Text>
          </TouchableOpacity>

          {resultDiskon && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>
                Metode: {resultDiskon.metode}
              </Text>
              <Text style={styles.resultText}>
                Subtotal: Rp{" "}
                {resultDiskon.pembelian_sebelum_diskon.toLocaleString()}
              </Text>
              <Text style={styles.resultText}>
                Diskon: {resultDiskon.diskon_persen}% (Rp{" "}
                {resultDiskon.nilai_diskon.toLocaleString()})
              </Text>
              <Text
                style={[
                  styles.resultText,
                  { fontWeight: "bold", color: "#10B981" },
                ]}
              >
                Total Bayar: Rp{" "}
                {resultDiskon.total_yang_harus_dibayar.toLocaleString()}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* Konten 3: Switch-Case Diskon */}
      {activeSubTab === "switch" && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Menentukan Diskon dengan (Switch-Case / Match-Case)
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan Total Pembelian (Rp)"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={totalBelanja}
            onChangeText={setTotalBelanja}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleDiskon("switch-case")}
          >
            <Text style={styles.buttonText}>Hitung Diskon (Switch-Case)</Text>
          </TouchableOpacity>

          {resultDiskon && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>
                Metode: {resultDiskon.metode}
              </Text>
              <Text style={styles.resultText}>
                Subtotal: Rp{" "}
                {resultDiskon.pembelian_sebelum_diskon.toLocaleString()}
              </Text>
              <Text style={styles.resultText}>
                Diskon: {resultDiskon.diskon_persen}% (Rp{" "}
                {resultDiskon.nilai_diskon.toLocaleString()})
              </Text>
              <Text
                style={[
                  styles.resultText,
                  { fontWeight: "bold", color: "#10B981" },
                ]}
              >
                Total Bayar: Rp{" "}
                {resultDiskon.total_yang_harus_dibayar.toLocaleString()}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", alignItems: "center", padding: 16 },
  title: {
    fontSize: 20,
    fontWeight: "900",
    color: "#050505",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 20,
    textAlign: "center",
  },

  // Bingkai Satu Panjang (Segmented Container)
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 8, // Bentuk tidak terlalu lonjong (kotak modern)
    padding: 4,
    marginBottom: 20,
    width: "100%",
    maxWidth: 580,
    borderWidth: 1,
    borderColor: "#dddad6",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    overflow: "hidden",
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  activeTabGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  tabText: {
    color: "#6B7280",
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
  },
  tabTextActive: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
    textAlign: "center",
  },

  card: {
    width: "100%",
    maxWidth: 580,
    backgroundColor: "#18181B",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#27272A",
    color: "#FFFFFF",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#3F3F46",
  },
  button: {
    backgroundColor: "#FF1236",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 14 },
  resultBox: {
    marginTop: 16,
    padding: 12,
    backgroundColor: "#27272A",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#3F3F46",
  },
  resultText: { color: "#E4E4E7", fontSize: 13, marginBottom: 4 },
  infoText: {
    color: "#38BDF8",
    fontSize: 12,
    marginTop: 6,
    fontStyle: "italic",
  },
});
