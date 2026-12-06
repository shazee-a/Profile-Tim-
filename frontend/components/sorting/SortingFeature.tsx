import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type AlgorithmKey = "bubble" | "selection" | "insertion" | "merge" | "quick";
type SortOrder = "asc" | "desc";
type DataMode = "number" | "text";

interface SortMetrics {
  sorted: (number | string)[];
  comparisons: number;
  swapsOrMoves: number;
}

const ALGORITHMS: { key: AlgorithmKey; label: string; desc: string }[] = [
  {
    key: "bubble",
    label: "Bubble Sort",
    desc: "Membandingkan elemen bersebelahan dan menukarnya hingga terurut.",
  },
  {
    key: "selection",
    label: "Selection Sort",
    desc: "Mencari elemen paling kecil/besar lalu menempatkannya ke posisi awal.",
  },
  {
    key: "insertion",
    label: "Insertion Sort",
    desc: "Menyisipkan tiap elemen ke posisi yang tepat seperti menyusun kartu.",
  },
  {
    key: "merge",
    label: "Merge Sort",
    desc: "Membagi array jadi dua bagian (divide & conquer), lalu menggabungkannya terurut.",
  },
  {
    key: "quick",
    label: "Quick Sort",
    desc: "Memilih pivot, mempartisi elemen lebih kecil/besar, lalu mengurutkan rekursif.",
  },
];

export default function SortingFeature() {
  const [dataMode, setDataMode] = useState<DataMode>("number");
  const [algorithm, setAlgorithm] = useState<AlgorithmKey>("bubble");
  const [order, setOrder] = useState<SortOrder>("asc");
  const [rawInput, setRawInput] = useState("64, 12, 99, 25, 8, 42, 17");
  const [result, setResult] = useState<SortMetrics | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeAlgoInfo = useMemo(
    () => ALGORITHMS.find((a) => a.key === algorithm)!,
    [algorithm]
  );

  // Komparator umum untuk Ascending & Descending (angka maupun string A-Z / Z-A)
  const compareValues = (
    a: number | string,
    b: number | string,
    sortOrder: SortOrder
  ): number => {
    let base = 0;
    if (typeof a === "number" && typeof b === "number") {
      base = a - b;
    } else {
      base = String(a).localeCompare(String(b), undefined, {
        sensitivity: "base",
        numeric: true,
      });
    }
    return sortOrder === "asc" ? base : -base;
  };

  const runSortingAlgorithm = (
    input: (number | string)[],
    algo: AlgorithmKey,
    sortOrder: SortOrder
  ): SortMetrics => {
    const arr = [...input];
    let comparisons = 0;
    let swapsOrMoves = 0;

    if (algo === "bubble") {
      const n = arr.length;
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
          comparisons++;
          if (compareValues(arr[j], arr[j + 1], sortOrder) > 0) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swapsOrMoves++;
            swapped = true;
          }
        }
        if (!swapped) break;
      }
      return { sorted: arr, comparisons, swapsOrMoves };
    }

    if (algo === "selection") {
      const n = arr.length;
      for (let i = 0; i < n - 1; i++) {
        let targetIdx = i;
        for (let j = i + 1; j < n; j++) {
          comparisons++;
          if (compareValues(arr[j], arr[targetIdx], sortOrder) < 0) {
            targetIdx = j;
          }
        }
        if (targetIdx !== i) {
          [arr[i], arr[targetIdx]] = [arr[targetIdx], arr[i]];
          swapsOrMoves++;
        }
      }
      return { sorted: arr, comparisons, swapsOrMoves };
    }

    if (algo === "insertion") {
      for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0) {
          comparisons++;
          if (compareValues(arr[j], key, sortOrder) > 0) {
            arr[j + 1] = arr[j];
            swapsOrMoves++;
            j--;
          } else {
            break;
          }
        }
        arr[j + 1] = key;
      }
      return { sorted: arr, comparisons, swapsOrMoves };
    }

    if (algo === "merge") {
      const mergeSort = (items: (number | string)[]): (number | string)[] => {
        if (items.length <= 1) return items;
        const mid = Math.floor(items.length / 2);
        const left = mergeSort(items.slice(0, mid));
        const right = mergeSort(items.slice(mid));

        const merged: (number | string)[] = [];
        let i = 0;
        let j = 0;

        while (i < left.length && j < right.length) {
          comparisons++;
          if (compareValues(left[i], right[j], sortOrder) <= 0) {
            merged.push(left[i++]);
          } else {
            merged.push(right[j++]);
          }
          swapsOrMoves++;
        }

        while (i < left.length) {
          merged.push(left[i++]);
          swapsOrMoves++;
        }
        while (j < right.length) {
          merged.push(right[j++]);
          swapsOrMoves++;
        }

        return merged;
      };

      return { sorted: mergeSort(arr), comparisons, swapsOrMoves };
    }

    // Quick Sort (Lomuto / Hoare style partitioning)
    const quickSort = (items: (number | string)[]): (number | string)[] => {
      if (items.length <= 1) return items;
      const pivot = items[items.length - 1];
      const left: (number | string)[] = [];
      const right: (number | string)[] = [];

      for (let i = 0; i < items.length - 1; i++) {
        comparisons++;
        if (compareValues(items[i], pivot, sortOrder) <= 0) {
          left.push(items[i]);
        } else {
          right.push(items[i]);
        }
        swapsOrMoves++;
      }

      return [...quickSort(left), pivot, ...quickSort(right)];
    };

    return { sorted: quickSort(arr), comparisons, swapsOrMoves };
  };

  const handleSwitchMode = (nextMode: DataMode) => {
    setDataMode(nextMode);
    setResult(null);
    setErrorMsg(null);
    setRawInput(
      nextMode === "number"
        ? "64, 12, 99, 25, 8, 42, 17"
        : "Zain, Budi, Andi, Rina, Farah, Dimas"
    );
  };

  const handleRandomize = () => {
    setErrorMsg(null);
    setResult(null);
    if (dataMode === "number") {
      const randomNums = Array.from({ length: 7 }, () =>
        Math.floor(Math.random() * 99) + 1
      );
      setRawInput(randomNums.join(", "));
    } else {
      const pool = ["Andi", "Budi", "Citra", "Dodi", "Eka", "Fajar", "Gita", "Hana"];
      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
      setRawInput(shuffled.join(", "));
    }
  };

  const handleSort = () => {
    setErrorMsg(null);
    const tokens = rawInput
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (tokens.length === 0) {
      setErrorMsg("Masukkan minimal 1 data yang dipisahkan dengan koma.");
      return;
    }

    if (dataMode === "number") {
      const nums = tokens.map((t) => Number(t));
      if (nums.some((n) => Number.isNaN(n))) {
        setErrorMsg("Mode Angka hanya menerima angka valid, contoh: 10, 3, 25.");
        return;
      }
      setResult(runSortingAlgorithm(nums, algorithm, order));
    } else {
      setResult(runSortingAlgorithm(tokens, algorithm, order));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>FITUR SORTING</Text>
        <Text style={styles.subtitle}>
          Bubble, Selection, Insertion, Merge & Quick Sort (Ascending / Descending)
        </Text>

        {/* Pilihan Mode Data */}
        <View style={styles.rowGap}>
          <TouchableOpacity
            style={[styles.chipBtn, dataMode === "number" && styles.chipActive]}
            onPress={() => handleSwitchMode("number")}
          >
            <Text
              style={[
                styles.chipText,
                dataMode === "number" && styles.chipTextActive,
              ]}
            >
              Angka (1–10)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.chipBtn, dataMode === "text" && styles.chipActive]}
            onPress={() => handleSwitchMode("text")}
          >
            <Text
              style={[
                styles.chipText,
                dataMode === "text" && styles.chipTextActive,
              ]}
            >
              Huruf / Teks (A–Z)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Pilihan Algoritma */}
        <View style={styles.algoWrap}>
          {ALGORITHMS.map((algo) => {
            const isActive = algorithm === algo.key;
            return (
              <TouchableOpacity
                key={algo.key}
                style={styles.algoBtn}
                onPress={() => setAlgorithm(algo.key)}
                activeOpacity={0.9}
              >
                {isActive ? (
                  <LinearGradient
                    colors={["#FF1236", "#FF5722"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.activeGradient}
                  >
                    <Text style={styles.algoTextActive}>{algo.label}</Text>
                  </LinearGradient>
                ) : (
                  <Text style={styles.algoText}>{algo.label}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Card Utama Input & Urutan */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{activeAlgoInfo.label}</Text>
          <Text style={styles.cardDesc}>{activeAlgoInfo.desc}</Text>

          {/* Ascending / Descending */}
          <View style={styles.orderRow}>
            <TouchableOpacity
              style={[
                styles.orderBtn,
                order === "asc" && styles.orderBtnActive,
              ]}
              onPress={() => setOrder("asc")}
            >
              <Text
                style={[
                  styles.orderText,
                  order === "asc" && styles.orderTextActive,
                ]}
              >
                ↑ Ascending ({dataMode === "number" ? "Kecil → Besar" : "A → Z"})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.orderBtn,
                order === "desc" && styles.orderBtnActive,
              ]}
              onPress={() => setOrder("desc")}
            >
              <Text
                style={[
                  styles.orderText,
                  order === "desc" && styles.orderTextActive,
                ]}
              >
                ↓ Descending ({dataMode === "number" ? "Besar → Kecil" : "Z → A"})
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Data Input (pisahkan dengan koma):</Text>
          <TextInput
            style={styles.input}
            value={rawInput}
            onChangeText={setRawInput}
            placeholder={
              dataMode === "number"
                ? "Contoh: 10, 4, 8, 2"
                : "Contoh: Budi, Andi, Citra"
            }
            placeholderTextColor="#888"
          />

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={handleRandomize}
            >
              <Text style={styles.secondaryBtnText}>Acak Data</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.primaryBtn} onPress={handleSort}>
              <Text style={styles.primaryBtnText}>Urutkan Data</Text>
            </TouchableOpacity>
          </View>

          {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

          {result && (
            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>
                Hasil ({order === "asc" ? "Ascending" : "Descending"}):
              </Text>
              <View style={styles.chipsResult}>
                {result.sorted.map((item, idx) => (
                  <View key={idx} style={styles.resultChip}>
                    <Text style={styles.resultChipText}>{item}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.metaText}>
                Perbandingan: {result.comparisons}x • Pergerakan/Swap:{" "}
                {result.swapsOrMoves}x
              </Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1 },
  container: { width: "100%", alignItems: "center", padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: "#050505",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 16,
    textAlign: "center",
  },
  rowGap: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  chipBtn: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  chipActive: {
    backgroundColor: "#18181B",
    borderColor: "#18181B",
  },
  chipText: { fontSize: 12, fontWeight: "700", color: "#374151" },
  chipTextActive: { color: "#FFFFFF" },
  algoWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    maxWidth: 640,
    marginBottom: 16,
  },
  algoBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#DDDAD6",
    minWidth: 112,
  },
  activeGradient: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  algoText: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    textAlign: "center",
  },
  algoTextActive: {
    fontSize: 12,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
  },
  card: {
    width: "100%",
    maxWidth: 640,
    backgroundColor: "#18181B",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  cardDesc: {
    color: "#A1A1AA",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 16,
  },
  orderRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  orderBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "#27272A",
    borderWidth: 1,
    borderColor: "#3F3F46",
    alignItems: "center",
  },
  orderBtnActive: {
    backgroundColor: "#FF1236",
    borderColor: "#FF1236",
  },
  orderText: { color: "#D4D4D8", fontSize: 12, fontWeight: "700" },
  orderTextActive: { color: "#FFFFFF", fontWeight: "900" },
  label: { color: "#E4E4E7", fontSize: 12, marginBottom: 6, fontWeight: "600" },
  input: {
    backgroundColor: "#27272A",
    color: "#FFFFFF",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#3F3F46",
    marginBottom: 14,
  },
  actionRow: { flexDirection: "row", gap: 10 },
  secondaryBtn: {
    flex: 1,
    backgroundColor: "#27272A",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#52525B",
  },
  secondaryBtnText: { color: "#E4E4E7", fontWeight: "700", fontSize: 13 },
  primaryBtn: {
    flex: 2,
    backgroundColor: "#FF1236",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  primaryBtnText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 14 },
  errorText: { color: "#F87171", fontSize: 12, marginTop: 10 },
  resultBox: {
    marginTop: 16,
    padding: 14,
    backgroundColor: "#27272A",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#3F3F46",
  },
  resultLabel: { color: "#A1A1AA", fontSize: 12, marginBottom: 10 },
  chipsResult: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  resultChip: {
    backgroundColor: "#18181B",
    borderWidth: 1,
    borderColor: "#FF5722",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  resultChipText: { color: "#10B981", fontWeight: "bold", fontSize: 14 },
  metaText: { color: "#38BDF8", fontSize: 12, marginTop: 12, fontStyle: "italic" },
});