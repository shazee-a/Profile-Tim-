import { useState } from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import BilanganFeature from "./bilangan/BilanganFeature";
import BranchingFeature from "./branching/BranchingFeature";
import GamesFeature from "./games/GamesFeature";
import LuasCalculator from "./math/LuasCalculator";
import QuestionnaireFeature from "./quiz/QuestionnaireFeature";
import SortingFeature from "./sorting/SortingFeature";
import Size from "./dashboard/size";

export default function ProjectSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  const [selectedProject, setSelectedProject] = useState<
    "math" | "quiz" | "branching" | "games" | "bilangan" | "sorting" | "dashboard" | null
  >(null);

  const openProject = (
    type: "math" | "quiz" | "branching" | "games" | "bilangan" | "sorting" | "dashboard",
  ) => {
    setSelectedProject(type);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>PROJECT & GAMES</Text>
      <Text style={styles.subtitle}>
        Pilih modul tugas pemrograman mobile di bawah ini
      </Text>

      {selectedProject === null ? (
        <View
          style={[styles.gridContainer, isMobile && styles.gridContainerMobile]}
        >
          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("math")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>MATHEMATICS</Text>
                <Text style={styles.cardTitle}>
                  Model Mathematics & Kalkulator Luas/Volume
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("quiz")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>QUIZ & POLLING</Text>
                <Text style={styles.cardTitle}>
                  Kuesioner Interaktif & Real-Time Voting
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("branching")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>LOGIC & ALGORITHM</Text>
                <Text style={styles.cardTitle}>
                  Branching (Cascading IF, Nested IF & Switch-Case)
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("games")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>TUGAS KELOMPOK GAMES</Text>
                <Text style={styles.cardTitle}>
                  Tebak Angka, Tic Tac Toe & Aksi Mahasiswa
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("bilangan")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>LOOPING & ALGORITHM</Text>
                <Text style={styles.cardTitle}>
                  Fitur Deret Bilangan (For, While, Do-While & Prima)
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("sorting")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>SORTING ALGORITHM</Text>
                <Text style={styles.cardTitle}>
                  Bubble, Selection, Insertion, Merge & Quick Sort (Asc/Desc)
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardBox}
            onPress={() => openProject("dashboard")}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{
                uri: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
              }}
              style={styles.cardBg}
              imageStyle={styles.cardImageStyle}
            >
              <View style={styles.cardOverlay}>
                <Text style={styles.cardCategory}>DASHBOARD</Text>
                <Text style={styles.cardTitle}>
                  5 Grafik Berbeda & Polling Kelas (Berat, Tinggi, Baju, Sepatu, Gol. Darah)
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.fullScreenContainer}>
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={closeProject}
              activeOpacity={0.8}
            >
              <Text style={styles.backButtonText}>
                ← Kembali ke Daftar Proyek
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.fullScrollInner}
            showsVerticalScrollIndicator={false}
          >
            {selectedProject === "math" && <LuasCalculator />}
            {selectedProject === "quiz" && <QuestionnaireFeature />}
            {selectedProject === "branching" && <BranchingFeature />}
            {selectedProject === "games" && <GamesFeature />}
            {selectedProject === "bilangan" && <BilanganFeature />}
            {selectedProject === "sorting" && <SortingFeature />}
            {selectedProject === "dashboard" && <Size />}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", alignItems: "center", paddingVertical: 20 },
  sectionTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#111827",
    textAlign: "center",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 24,
    textAlign: "center",
    marginTop: 4,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
    width: "100%",
    maxWidth: 900,
  },
  gridContainerMobile: {
    flexDirection: "column",
    gap: 16,
    paddingHorizontal: 16,
  },
  cardBox: {
    width: 400,
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#18181B",
    marginBottom: 16,
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    //@ts-ignore
    ":hover": {
      transform: "translateY(-8px) scale(1.03)",
      boxShadow:
        "0 20px 25px -5px rgba(0, 0, 0, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    },
  } as any,
  cardBg: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  cardImageStyle: { borderRadius: 16 },
  cardOverlay: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-end",
    borderRadius: 16,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  cardCategory: {
    color: "#38BDF8",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    lineHeight: 20,
  },
  fullScreenContainer: {
    width: "100%",
    maxWidth: 750,
    alignSelf: "center",
    paddingHorizontal: 16,
  },
  topBar: { width: "100%", marginBottom: 16, alignItems: "flex-start" },
  backButton: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  backButtonText: { fontSize: 13, fontWeight: "bold", color: "#374151" },
  fullScrollInner: { paddingBottom: 40, alignItems: "center" },
});
