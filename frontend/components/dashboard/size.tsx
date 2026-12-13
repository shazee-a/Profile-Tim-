import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import Svg, { Circle, G } from "react-native-svg";

type ShirtSize = "S" | "M" | "L" | "XL";
type BloodType = "A" | "B" | "AB" | "O";

interface PollEntry {
  id: number;
  name: string;
  weight: number;
  height: number;
  shirt: ShirtSize;
  shoe: number;
  blood: BloodType;
}

const INITIAL_POLLS: PollEntry[] = [
  {
    id: 1,
    name: "Raka",
    weight: 58,
    height: 168,
    shirt: "M",
    shoe: 41,
    blood: "O",
  },
  {
    id: 2,
    name: "Nadia",
    weight: 49,
    height: 158,
    shirt: "S",
    shoe: 38,
    blood: "A",
  },
  {
    id: 3,
    name: "Fajar",
    weight: 74,
    height: 175,
    shirt: "XL",
    shoe: 43,
    blood: "B",
  },
  {
    id: 4,
    name: "Salsa",
    weight: 54,
    height: 162,
    shirt: "M",
    shoe: 39,
    blood: "O",
  },
  {
    id: 5,
    name: "Dimas",
    weight: 67,
    height: 171,
    shirt: "L",
    shoe: 42,
    blood: "AB",
  },
  {
    id: 6,
    name: "Ayu",
    weight: 52,
    height: 160,
    shirt: "S",
    shoe: 38,
    blood: "A",
  },
  {
    id: 7,
    name: "Bagas",
    weight: 81,
    height: 178,
    shirt: "XL",
    shoe: 44,
    blood: "O",
  },
  {
    id: 8,
    name: "Tari",
    weight: 61,
    height: 165,
    shirt: "L",
    shoe: 40,
    blood: "B",
  },
  {
    id: 9,
    name: "Hendra",
    weight: 65,
    height: 170,
    shirt: "L",
    shoe: 42,
    blood: "O",
  },
  {
    id: 10,
    name: "Putri",
    weight: 47,
    height: 156,
    shirt: "S",
    shoe: 37,
    blood: "A",
  },
  {
    id: 11,
    name: "Ilham",
    weight: 71,
    height: 173,
    shirt: "L",
    shoe: 42,
    blood: "B",
  },
  {
    id: 12,
    name: "Nisa",
    weight: 56,
    height: 163,
    shirt: "M",
    shoe: 39,
    blood: "O",
  },
];

const SHIRT_LIST: ShirtSize[] = ["S", "M", "L", "XL"];
const BLOOD_LIST: BloodType[] = ["A", "B", "AB", "O"];
const SHOE_LIST = [37, 38, 39, 40, 41, 42, 43, 44];
const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899"];

export default function Size() {
  const { width } = useWindowDimensions();
  const isWide = width >= 680;

  const [polls, setPolls] = useState<PollEntry[]>(INITIAL_POLLS);
  const [name, setName] = useState("");
  const [weightInput, setWeightInput] = useState("65");
  const [heightInput, setHeightInput] = useState("170");
  const [shirt, setShirt] = useState<ShirtSize>("L");
  const [shoeInput, setShoeInput] = useState("42");
  const [blood, setBlood] = useState<BloodType>("O");
  const [feedback, setFeedback] = useState("");

  const handleAddPoll = () => {
    const w = Number(weightInput);
    const h = Number(heightInput);
    const s = Number(shoeInput);

    if (
      !w ||
      w < 25 ||
      w > 200 ||
      !h ||
      h < 100 ||
      h > 230 ||
      !s ||
      s < 30 ||
      s > 50
    ) {
      setFeedback(
        "Cek input: Berat (25-200 kg), Tinggi (100-230 cm), Sepatu (30-50).",
      );
      return;
    }

    const nextEntry: PollEntry = {
      id: Date.now(),
      name: name.trim() || `Peserta ${polls.length + 1}`,
      weight: w,
      height: h,
      shirt,
      shoe: s,
      blood,
    };

    setPolls((prev) => [...prev, nextEntry]);
    setName("");
    setFeedback(
      `Data "${nextEntry.name}" masuk ke polling & semua grafik ter-update!`,
    );
  };

  const handleReset = () => {
    setPolls(INITIAL_POLLS);
    setFeedback("Data dikembalikan ke sampel awal kelas.");
  };

  const shirtStats = useMemo(() => {
    const total = polls.length || 1;
    return SHIRT_LIST.map((sz, idx) => {
      const count = polls.filter((p) => p.shirt === sz).length;
      const pct = Math.round((count / total) * 100);
      return { label: sz, count, pct, color: COLORS[idx] };
    });
  }, [polls]);

  const shoeStats = useMemo(() => {
    const map = new Map<number, number>();
    SHOE_LIST.forEach((no) => map.set(no, 0));
    polls.forEach((p) => {
      map.set(p.shoe, (map.get(p.shoe) ?? 0) + 1);
    });
    const rows = Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([shoe, count]) => ({ label: String(shoe), count }));
    const maxCount = Math.max(1, ...rows.map((r) => r.count));
    return { rows, maxCount };
  }, [polls]);

  const heightTrend = useMemo(() => {
    const sorted = [...polls].sort((a, b) => a.height - b.height);
    const heights = sorted.map((p) => p.height);
    const minH = heights.length ? Math.min(...heights) - 5 : 150;
    const maxH = heights.length ? Math.max(...heights) + 5 : 185;
    const avgH = heights.length
      ? (heights.reduce((a, b) => a + b, 0) / heights.length).toFixed(1)
      : "0";
    return { sorted, minH, maxH, avgH };
  }, [polls]);

  const weightBuckets = useMemo(() => {
    const buckets = [
      { label: "< 50 kg", count: 0, color: "#38BDF8" },
      { label: "50 - 59 kg", count: 0, color: "#10B981" },
      { label: "60 - 69 kg", count: 0, color: "#F59E0B" },
      { label: "70 - 79 kg", count: 0, color: "#8B5CF6" },
      { label: "≥ 80 kg", count: 0, color: "#EF4444" },
    ];
    polls.forEach((p) => {
      if (p.weight < 50) buckets[0].count += 1;
      else if (p.weight < 60) buckets[1].count += 1;
      else if (p.weight < 70) buckets[2].count += 1;
      else if (p.weight < 80) buckets[3].count += 1;
      else buckets[4].count += 1;
    });
    const maxCount = Math.max(1, ...buckets.map((b) => b.count));
    const avgW = polls.length
      ? (polls.reduce((a, b) => a + b.weight, 0) / polls.length).toFixed(1)
      : "0";
    return { buckets, maxCount, avgW };
  }, [polls]);

  const bloodStats = useMemo(() => {
    const total = polls.length || 1;
    const maxCount = Math.max(
      1,
      ...BLOOD_LIST.map((b) => polls.filter((p) => p.blood === b).length),
    );
    return BLOOD_LIST.map((b, i) => {
      const count = polls.filter((p) => p.blood === b).length;
      const pct = Math.round((count / total) * 100);
      const ratio = count / maxCount;
      return { label: `Gol. ${b}`, count, pct, ratio, color: COLORS[i] };
    });
  }, [polls]);

  return (
    <ScrollView style={styles.wrapper} contentContainerStyle={styles.content}>
      <Text style={styles.title}>DASHBOARD & POLLING KELAS</Text>
      <Text style={styles.subtitle}>
        5 Jenis Diagram • 5 Item Data ({polls.length} Responden Terdata)
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardHeading}>Input Polling Kelas Baru</Text>

        <Text style={styles.label}>Nama / Inisial</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Zen"
          value={name}
          onChangeText={setName}
        />

        <View style={styles.rowGap}>
          <View style={styles.halfCol}>
            <Text style={styles.label}>1. Berat Badan (kg)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={weightInput}
              onChangeText={setWeightInput}
            />
          </View>
          <View style={styles.halfCol}>
            <Text style={styles.label}>2. Tinggi Badan (cm)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={heightInput}
              onChangeText={setHeightInput}
            />
          </View>
        </View>

        <Text style={styles.label}>3. Ukuran Baju</Text>
        <View style={styles.chipRow}>
          {SHIRT_LIST.map((sz) => {
            const active = shirt === sz;
            return (
              <TouchableOpacity
                key={sz}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setShirt(sz)}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {sz}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>4. Nomor Sepatu</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={shoeInput}
          onChangeText={setShoeInput}
        />

        <Text style={styles.label}>5. Golongan Darah</Text>
        <View style={styles.chipRow}>
          {BLOOD_LIST.map((b) => {
            const active = blood === b;
            return (
              <TouchableOpacity
                key={b}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setBlood(b)}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {b}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleAddPoll}>
            <Text style={styles.primaryBtnText}>+ Kirim ke Polling</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleReset}>
            <Text style={styles.secondaryBtnText}>Reset Sampel</Text>
          </TouchableOpacity>
        </View>

        {feedback ? <Text style={styles.feedbackText}>{feedback}</Text> : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.chartBadge}>GRAFIK 1 • DONUT PROPORSI</Text>
        <Text style={styles.cardHeading}>Ukuran Baju Kelas</Text>
        <View style={styles.donutContainer}>
          {(() => {
            const size = 136;
            const strokeWidth = 22;
            const radius = (size - strokeWidth) / 2;
            const circumference = 2 * Math.PI * radius;
            let cumulativeRatio = 0;

            return (
              <View
                style={{
                  position: "relative",
                  width: size,
                  height: size,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                  <G rotation={-90} origin={`${size / 2}, ${size / 2}`}>
                    {shirtStats.map((item) => {
                      const ratio = polls.length
                        ? item.count / polls.length
                        : 0;
                      const dashLength = ratio * circumference;
                      const dashOffset = -cumulativeRatio * circumference;
                      cumulativeRatio += ratio;

                      if (ratio <= 0) return null;

                      return (
                        <Circle
                          key={item.label}
                          cx={size / 2}
                          cy={size / 2}
                          r={radius}
                          stroke={item.color}
                          strokeWidth={strokeWidth}
                          fill="transparent"
                          strokeDasharray={`${dashLength} ${circumference}`}
                          strokeDashoffset={dashOffset}
                        />
                      );
                    })}
                  </G>
                </Svg>

                <View style={[styles.donutHole, { position: "absolute" }]}>
                  <Text style={styles.donutTotal}>{polls.length}</Text>
                  <Text style={styles.donutSub}>Data</Text>
                </View>
              </View>
            );
          })()}

          <View style={styles.legendCol}>
            {shirtStats.map((item) => (
              <View key={item.label} style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <Text style={styles.legendText}>
                  {item.label}: <Text style={styles.bold}>{item.count}</Text> (
                  {item.pct}%)
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.chartBadge}>GRAFIK 2 • VERTICAL BAR CHART</Text>
        <Text style={styles.cardHeading}>Distribusi Nomor Sepatu</Text>
        <View style={styles.vBarArea}>
          {shoeStats.rows.map((item) => {
            const heightPct = Math.max(
              6,
              Math.round((item.count / shoeStats.maxCount) * 100),
            );
            return (
              <View key={item.label} style={styles.vBarCol}>
                <Text style={styles.vBarValue}>{item.count}</Text>
                <View style={styles.vBarTrack}>
                  <View
                    style={[styles.vBarFill, { height: `${heightPct}%` }]}
                  />
                </View>
                <Text style={styles.vBarLabel}>{item.label}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.chartBadge}>GRAFIK 3 • LINE TREND CHART</Text>
        <Text style={styles.cardHeading}>
          Tren Tinggi Badan (Rata-rata: {heightTrend.avgH} cm)
        </Text>
        <View style={styles.lineChartBox}>
          <View style={styles.lineTrack}>
            {heightTrend.sorted.map((person, idx) => {
              const span = Math.max(1, heightTrend.maxH - heightTrend.minH);
              const bottomPct = Math.min(
                90,
                Math.max(
                  8,
                  Math.round(((person.height - heightTrend.minH) / span) * 85),
                ),
              );
              return (
                <View key={person.id} style={styles.linePointCol}>
                  <Text style={styles.pointVal}>{person.height}</Text>
                  <View style={styles.pointGuide}>
                    <View
                      style={[styles.pointDot, { bottom: `${bottomPct}%` }]}
                    />
                  </View>
                  <Text style={styles.pointIdx}>#{idx + 1}</Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.chartBadge}>GRAFIK 4 • HORIZONTAL BAR CHART</Text>
        <Text style={styles.cardHeading}>
          Kelompok Berat Badan (Rata-rata: {weightBuckets.avgW} kg)
        </Text>
        {weightBuckets.buckets.map((b) => {
          const widthPct = Math.max(
            4,
            Math.round((b.count / weightBuckets.maxCount) * 100),
          );
          return (
            <View key={b.label} style={styles.hBarRow}>
              <Text style={styles.hBarLabel}>{b.label}</Text>
              <View style={styles.hBarTrack}>
                <View
                  style={[
                    styles.hBarFill,
                    { width: `${widthPct}%`, backgroundColor: b.color },
                  ]}
                />
              </View>
              <Text style={styles.hBarCount}>{b.count}</Text>
            </View>
          );
        })}
      </View>

      <View style={[styles.card, isWide && styles.lastCard]}>
        <Text style={styles.chartBadge}>GRAFIK 5 • RADIAL / SPOKE CHART</Text>
        <Text style={styles.cardHeading}>Sebaran Golongan Darah</Text>
        <View style={styles.radarGrid}>
          {bloodStats.map((item) => {
            const fillPct = Math.max(12, Math.round(item.ratio * 100));
            return (
              <View key={item.label} style={styles.radarCard}>
                <Text style={styles.radarTitle}>{item.label}</Text>
                <View style={styles.radialOuter}>
                  <View
                    style={[
                      styles.radialInner,
                      {
                        width: `${fillPct}%`,
                        height: `${fillPct}%`,
                        backgroundColor: item.color,
                      },
                    ]}
                  />
                  <Text style={styles.radialNumber}>{item.count}</Text>
                </View>
                <Text style={styles.radarPct}>{item.pct}% kelas</Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "100%" },
  content: { paddingBottom: 32, gap: 16 },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111827",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 4,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    width: "100%",
  },
  lastCard: { marginBottom: 8 },
  chartBadge: {
    fontSize: 10,
    fontWeight: "800",
    color: "#2563EB",
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 6,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },
  rowGap: { flexDirection: "row", gap: 12 },
  halfCol: { flex: 1 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 4 },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#F9FAFB",
  },
  chipActive: { backgroundColor: "#111827", borderColor: "#111827" },
  chipText: { fontSize: 13, fontWeight: "700", color: "#374151" },
  chipTextActive: { color: "#FFFFFF" },
  btnRow: { flexDirection: "row", gap: 10, marginTop: 14 },
  primaryBtn: {
    flex: 1,
    backgroundColor: "#2563EB",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  secondaryBtn: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  secondaryBtnText: { color: "#1F2937", fontWeight: "700", fontSize: 13 },
  feedbackText: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: "600",
    color: "#059669",
  },
  donutContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    flexWrap: "wrap",
  },
  donutRing: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 8,
    borderColor: "#10B981",
  },
  donutHole: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  donutTotal: { fontSize: 18, fontWeight: "900", color: "#111827" },
  donutSub: { fontSize: 11, color: "#6B7280", fontWeight: "700" },
  legendCol: { flex: 1, gap: 6, minWidth: 150 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 13, color: "#374151" },
  bold: { fontWeight: "800", color: "#111827" },
  vBarArea: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 150,
    paddingTop: 20,
    gap: 6,
  },
  vBarCol: {
    flex: 1,
    alignItems: "center",
    height: "100%",
    justifyContent: "flex-end",
  },
  vBarValue: {
    fontSize: 11,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  vBarTrack: {
    width: "100%",
    maxWidth: 28,
    height: 95,
    backgroundColor: "#F3F4F6",
    borderRadius: 6,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  vBarFill: { width: "100%", backgroundColor: "#2563EB", borderRadius: 6 },
  vBarLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4B5563",
    marginTop: 6,
  },
  lineChartBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  lineTrack: {
    flexDirection: "row",
    alignItems: "stretch",
    justifyContent: "space-between",
    height: 130,
  },
  linePointCol: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  pointVal: { fontSize: 10, fontWeight: "700", color: "#1F2937" },
  pointGuide: {
    flex: 1,
    width: 2,
    backgroundColor: "#DBEAFE",
    marginVertical: 4,
    position: "relative",
    alignItems: "center",
  },
  pointDot: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#EA580C",
  },
  pointIdx: { fontSize: 10, color: "#6B7280", fontWeight: "600" },
  hBarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  hBarLabel: { width: 78, fontSize: 12, fontWeight: "700", color: "#374151" },
  hBarTrack: {
    flex: 1,
    height: 18,
    backgroundColor: "#F3F4F6",
    borderRadius: 9,
    overflow: "hidden",
  },
  hBarFill: { height: "100%", borderRadius: 9 },
  hBarCount: {
    width: 26,
    textAlign: "right",
    fontSize: 12,
    fontWeight: "800",
    color: "#111827",
  },
  radarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  radarCard: {
    width: "47%",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  radarTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 8,
  },
  radialOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  radialInner: {
    position: "absolute",
    borderRadius: 999,
    opacity: 0.28,
  },
  radialNumber: { fontSize: 18, fontWeight: "900", color: "#111827" },
  radarPct: { fontSize: 11, color: "#4B5563", fontWeight: "700", marginTop: 6 },
});
