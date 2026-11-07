import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function BilanganFeature() {
  const [activeTab, setActiveTab] = useState<
    "bulat" | "ganjil" | "fibonacci" | "prima"
  >("bulat");
  const [dataDeret, setDataDeret] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [deskripsi, setDeskripsi] = useState<string>("");
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);

  // State untuk melacak angka berapa yang sedang di-hover mouse
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const fetchDeretBilangan = async (
    tipe: "bulat" | "ganjil" | "fibonacci" | "prima",
  ) => {
    setLoading(true);
    setSelectedNumber(null);
    try {
      const response = await fetch(
        `http://localhost:8000/api/v1/looping/${tipe}`,
      );
      const json = await response.json();
      setDataDeret(json.deret || []);
      setDeskripsi(json.deskripsi || "");
    } catch (error) {
      console.error("Gagal mengambil data dari backend:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeretBilangan(activeTab);
  }, [activeTab]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FITUR DERET BILANGAN</Text>
      <Text style={styles.subtitle}>
        Tugas Perulangan (For, While, Do-While & Prima)
      </Text>

      {/* Tab Menu Navigasi */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab("bulat")}
        >
          {activeTab === "bulat" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive}>1. Bulat (For)</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>1. Bulat (For)</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab("ganjil")}
        >
          {activeTab === "ganjil" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive}>2. Ganjil (While)</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>2. Ganjil (While)</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab("fibonacci")}
        >
          {activeTab === "fibonacci" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive}>3. Fibonacci (Do-While)</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>3. Fibonacci (Do-While)</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab("prima")}
        >
          {activeTab === "prima" ? (
            <LinearGradient
              colors={["#FF1236", "#FF5722"]}
              style={styles.activeTabGradient}
            >
              <Text style={styles.tabTextActive}>4. Bilangan Prima</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>4. Bilangan Prima</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Konten Kotak Hasil */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          {activeTab === "bulat" &&
            "1. Bilangan Bulat (Menggunakan Perulangan `for`)"}
          {activeTab === "ganjil" &&
            "2. Bilangan Ganjil (Menggunakan Perulangan `while`)"}
          {activeTab === "fibonacci" &&
            "3. Bilangan Fibonacci (Menggunakan Perulangan `do-while`)"}
          {activeTab === "prima" &&
            "4. Bilangan Prima (20 Angka Prima Pertama)"}
        </Text>
        <Text style={styles.desc}>{deskripsi}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            {selectedNumber !== null
              ? `✨ Angka yang Anda pilih: ${selectedNumber}`
              : "🔍 Arahkan kursor ke angka untuk melihat efek hover atau klik untuk memilih"}
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator
            size="small"
            color="#FF1236"
            style={{ marginVertical: 20 }}
          />
        ) : (
          <View style={styles.resultGrid}>
            {dataDeret.map((num, idx) => {
              const isHovered = hoveredIndex === idx;
              const isSelected = selectedNumber === num;

              return (
                <TouchableOpacity
                  key={idx}
                  activeOpacity={0.8}
                  onPress={() => setSelectedNumber(num)}
                  // Event handler khusus web untuk mendeteksi saat kursor mendekat/menjauh
                  {...({
                    onMouseEnter: () => setHoveredIndex(idx),
                    onMouseLeave: () => setHoveredIndex(null),
                  } as any)}
                  style={[
                    styles.numberBadge,
                    activeTab === "ganjil" && { borderColor: "#38BDF8" },
                    activeTab === "fibonacci" && { borderColor: "#34D399" },
                    activeTab === "prima" && { borderColor: "#FACC15" },
                    // Efek dinamis saat di-hover atau diklik
                    isHovered && styles.numberBadgeHover,
                    isSelected && styles.numberBadgeSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.numberText,
                      activeTab === "ganjil" && { color: "#38BDF8" },
                      activeTab === "fibonacci" && { color: "#34D399" },
                      activeTab === "prima" && { color: "#FACC15" },
                      (isHovered || isSelected) && { color: "#FFFFFF" },
                    ]}
                  >
                    {num}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>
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
  tabContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
    width: "100%",
    maxWidth: 620,
    borderWidth: 1,
    borderColor: "#dddad6",
    justifyContent: "center",
    gap: 4,
  },
  tabButton: {
    flex: 1,
    minWidth: 130,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    overflow: "hidden",
    paddingVertical: 10,
    paddingHorizontal: 4,
    cursor: "pointer",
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
    maxWidth: 620,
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
    marginBottom: 8,
    textAlign: "center",
  },
  desc: {
    color: "#A1A1AA",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: "#27272A",
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#3F3F46",
  },
  infoText: { color: "#FACC15", fontSize: 12, fontWeight: "bold" },
  resultGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  numberBadge: {
    width: 45,
    height: 45,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#FF1236",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.03)",
    cursor: "pointer",
  },
  // Gaya khusus saat kursor didekatkan (Hover)
  numberBadgeHover: {
    transform: [{ translateY: -4 }, { scale: 1.08 }],
    backgroundColor: "rgba(255, 18, 54, 0.3)",
    borderColor: "#FFFFFF",
    shadowColor: "#FF1236",
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
  // Gaya khusus saat angka diklik
  numberBadgeSelected: {
    backgroundColor: "#FF1236",
    borderColor: "#FFFFFF",
    transform: [{ scale: 1.1 }],
  },
  numberText: { color: "#FFFFFF", fontSize: 13, fontWeight: "bold" },
});
