import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ImageBackground,
  Image,
  TouchableWithoutFeedback,
  Platform,
  TextStyle,
  ImageStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function GamesFeature() {
  const [activeGameTab, setActiveGameTab] = useState<'tebak' | 'tictactoe' | 'jetpackGame'>('jetpackGame');

  // ================= STATE 1: TEBAK ANGKA =================
  const [targetAngka] = useState<number>(Math.floor(Math.random() * 10) + 1);
  const [tebakan, setTebbakan] = useState<string>('');
  const [pesanTebak, setPesanTebak] = useState<string>('Tebak angka antara 1 sampai 10!');

  const handleTebakAngka = () => {
    const angkaUser = parseInt(tebakan);
    if (isNaN(angkaUser)) {
      setPesanTebak('Masukkan angka yang valid!');
      return;
    }
    if (angkaUser === targetAngka) {
      setPesanTebak(`Selamat! Angka ${targetAngka} benar!`);
    } else if (angkaUser < targetAngka) {
      setPesanTebak('Terlalu kecil! Coba lagi.');
    } else {
      setPesanTebak('Terlalu besar! Coba lagi.');
    }
  };

  // ================= STATE 2: TIC TAC TOE =================
  const [board, setBoard] = useState<string[]>(Array(9).fill(''));
  const [isXTurn, setIsXTurn] = useState<boolean>(true);
  const [winner, setWinner] = useState<string | null>(null);

  const checkWinner = (currentBoard: string[]) => {
    const lines = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return currentBoard[a];
      }
    }
    return null;
  };

  const handlePressCell = (index: number) => {
    if (board[index] !== '' || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? 'X' : 'O';
    setBoard(newBoard);

    const menang = checkWinner(newBoard);
    if (menang) {
      setWinner(menang);
    } else if (!newBoard.includes('')) {
      setWinner('SERI (DRAW)');
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  // ================= STATE 3: AKSI MAHASISWA ARCADE =================
  const [mahasiswaX, setMahasiswaX] = useState<number>(140);
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameWin, setGameWin] = useState<boolean>(false);

  const [targetY, setTargetY] = useState<number>(40);
  const [targetX, setTargetX] = useState<number>(140);
  
  const targetProfiles = [
    { name: 'Bahlil', isWarga: false, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
    { name: 'Koruptor', isWarga: false, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
    { name: 'Warga Sipil', isWarga: true, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' }
  ];
  
  const [currentTarget, setCurrentTarget] = useState(targetProfiles[0]);
  const [targetLife, setTargetLife] = useState<number>(2);

  // State Peluru yang benar
  const [activeBullets, setActiveBullets] = useState<{ id: number; x: number; y: number }[]>([]);
  
  // State untuk Efek Partikel Angka Mengambang
  const [floatingTexts, setFloatingTexts] = useState<{ id: number; text: string; x: number; y: number; color: string }[]>([]);

  // Sintesis Efek Suara Web Audio API
  const playSound = (type: 'shoot' | 'hit' | 'wrong' | 'win') => {
    try {
      // @ts-ignore
      const windowAudio = window.AudioContext || window.webkitAudioContext;
      if (!windowAudio) return;
      const ctx = new windowAudio();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'shoot') {
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'hit') {
        osc.frequency.setValueAtTime(350, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === 'wrong') {
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(70, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'win') {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {}
  };

  const addFloatingText = (text: string, x: number, y: number, color: string) => {
    const id = Date.now() + Math.random();
    setFloatingTexts((prev) => [...prev, { id, text, x, y, color }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 700);
  };

  // Event Listener Keyboard
  useEffect(() => {
    if (Platform.OS === 'web' && activeGameTab === 'jetpackGame') {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (['Space', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault();
        }

        const maxX = 280;
        if (e.key === 'ArrowLeft') {
          setMahasiswaX((x) => Math.max(0, x - 35));
        } else if (e.key === 'ArrowRight') {
          setMahasiswaX((x) => Math.min(maxX, x + 35));
        } else if (e.key === ' ' || e.key === 'ArrowUp') {
          handleShootAction();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [activeGameTab, mahasiswaX, gameOver, gameWin, targetY, targetX, currentTarget, targetLife, activeBullets]);

  // Pergerakan Target & Peluru
  useEffect(() => {
    let interval: any;
    if (activeGameTab === 'jetpackGame' && !gameOver && !gameWin) {
      interval = setInterval(() => {
        const maxY = 310;
        setTargetY((prevY) => {
          if (prevY > maxY) {
            if (!currentTarget.isWarga) {
              setLives((l) => {
                if (l <= 1) {
                  setGameOver(true);
                  return 0;
                }
                return l - 1;
              });
            }
            setTargetY(40);
            spawnNewTarget();
            return 40;
          }
          return prevY + 2.8;
        });

        setActiveBullets((prevBullets) =>
          prevBullets
            .map((b) => ({ ...b, y: b.y - 35 }))
            .filter((b) => b.y > 20)
        );
      }, 30);
    }
    return () => clearInterval(interval);
  }, [activeGameTab, gameOver, gameWin, currentTarget, targetY, targetX]);

  const spawnNewTarget = () => {
    const randomProfile = targetProfiles[Math.floor(Math.random() * targetProfiles.length)];
    setCurrentTarget(randomProfile);
    const maxX = 270;
    setTargetX(Math.floor(Math.random() * maxX));
    setTargetLife(randomProfile.isWarga ? 1 : 2);
  };

  const handleShootAction = () => {
    if (gameOver || gameWin) return;

    playSound('shoot');
    const bulletStartY = 280;
    const newBullet = { id: Date.now() + Math.random(), x: mahasiswaX + 32, y: bulletStartY };
    setActiveBullets((prev) => [...prev, newBullet]);

    setTimeout(() => {
      const hitLimitY = 240;
      if (Math.abs(mahasiswaX - targetX) < 65 && targetY < hitLimitY) {
        if (currentTarget.isWarga) {
          playSound('wrong');
          addFloatingText('-10', targetX + 15, targetY, '#F87171');
          setScore((s) => Math.max(0, s - 10));
          setLives((l) => {
            if (l <= 1) {
              setGameOver(true);
              return 0;
            }
            return l - 1;
          });
        } else {
          playSound('hit');
          if (targetLife > 1) {
            setTargetLife(targetLife - 1);
            addFloatingText('HIT!', targetX + 10, targetY, '#38BDF8');
          } else {
            addFloatingText('+15', targetX + 10, targetY, '#34D399');
            setScore((s) => {
              const newScore = s + 15;
              if (newScore >= 60) {
                playSound('win');
                setGameWin(true);
              }
              return newScore;
            });
            setTargetY(40);
            spawnNewTarget();
          }
        }
      }
    }, 100);
  };

  const resetGame = () => {
    setScore(0);
    setLives(3);
    setTargetY(40);
    setActiveBullets([]);
    setFloatingTexts([]);
    setGameOver(false);
    setGameWin(false);
    spawnNewTarget();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TUGAS KELOMPOK GAMES</Text>
      <Text style={styles.subtitle}>Tebak Angka, Tic Tac Toe & Aksi Mahasiswa</Text>

      {/* Sub Menu Tab */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveGameTab('tebak')}>
          {activeGameTab === 'tebak' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>1. Tebak Angka</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>1. Tebak Angka</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveGameTab('tictactoe')}>
          {activeGameTab === 'tictactoe' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>2. Tic Tac Toe</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>2. Tic Tac Toe</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabButton} onPress={() => setActiveGameTab('jetpackGame')}>
          {activeGameTab === 'jetpackGame' ? (
            <LinearGradient colors={['#FF1236', '#FF5722']} style={styles.activeTabGradient}>
              <Text style={styles.tabTextActive}>3. Aksi Mahasiswa</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.tabText}>3. Aksi Mahasiswa</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Konten 1: Tebak Angka */}
      {activeGameTab === 'tebak' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mini Game: Tebak Angka (1 - 10)</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan angka tebakanmu"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={tebakan}
            onChangeText={setTebbakan}
          />
          <TouchableOpacity style={styles.button} onPress={handleTebakAngka}>
            <Text style={styles.buttonText}>Kirim Tebakan</Text>
          </TouchableOpacity>
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{pesanTebak}</Text>
          </View>
        </View>
      )}

      {/* Konten 2: Tic Tac Toe */}
      {activeGameTab === 'tictactoe' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mini Game: Tic Tac Toe</Text>
          <Text style={styles.infoText}>
            {winner ? (winner === 'SERI (DRAW)' ? 'Permainan Seri!' : `Pemenang: ${winner}`) : `Giliran Pemain: ${isXTurn ? 'X' : 'O'}`}
          </Text>
          <View style={styles.boardGrid}>
            {board.map((cell, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.cell}
                onPress={() => handlePressCell(idx)}
              >
                <Text style={styles.cellText}>{cell}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            style={[styles.button, { marginTop: 16 }]}
            onPress={() => { setBoard(Array(9).fill('')); setWinner(null); setIsXTurn(true); }}
          >
            <Text style={styles.buttonText}>Reset Permainan</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Konten 3: Aksi Mahasiswa Arcade */}
      {activeGameTab === 'jetpackGame' && (
        <View style={styles.immersiveWrapper}>
          
          <TouchableWithoutFeedback onPress={handleShootAction}>
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1000&q=80' }}
              style={styles.gameCanvasImmersive}
              imageStyle={{ borderRadius: 16 }}
            >
              <View style={styles.canvasOverlay}>
                <View style={styles.arcadeNeonBorder} />
                <View style={styles.scanlineOverlay} />

                {/* HUD Skor & Nyawa */}
                <View style={styles.hudContainer}>
                  <Text style={styles.arcadeHudText}>SKOR: {score} / 60</Text>
                  <Text style={styles.arcadeHudText}>NYAWA: {lives}</Text>
                </View>

                {/* Layar Game Over */}
                {gameOver && (
                  <View style={styles.overlayScreen}>
                    <Text style={[styles.overlayTitle, { color: '#F87171' }]}>PERJUANGAN GAGAL</Text>
                    <Text style={styles.overlayDesc}>Nyawa habis atau salah sasaran ke warga sipil!</Text>
                    <TouchableOpacity style={styles.startBtn} onPress={resetGame}>
                      <Text style={styles.buttonText}>Coba Lagi</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Layar Menang */}
                {gameWin && (
                  <View style={styles.overlayScreen}>
                    <Text style={[styles.overlayTitle, { color: '#34D399' }]}>REFORMASI BERHASIL</Text>
                    <Text style={styles.overlayDesc}>Aspirasi rakyat mencapai target!</Text>
                    <TouchableOpacity style={styles.startBtn} onPress={resetGame}>
                      <Text style={styles.buttonText}>Main Lagi</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Saat Permainan Berjalan */}
                {!gameOver && !gameWin && (
                  <>
                    <View style={[styles.targetCardContainer, { top: targetY, left: targetX }]}>
                      {/* Perbaikan Tipe ImageStyle */}
                      <Image source={{ uri: currentTarget.img }} style={styles.targetImageAvatar as ImageStyle} />
                      <View style={[styles.targetBadge, { backgroundColor: currentTarget.isWarga ? '#059669' : '#DC2626' }]}>
                        <Text style={styles.targetBadgeText}>
                          {currentTarget.name} {!currentTarget.isWarga && `(${targetLife})`}
                        </Text>
                      </View>
                    </View>

                    {activeBullets.map((bullet) => (
                      <View key={bullet.id} style={[styles.bulletEffect, { top: bullet.y, left: bullet.x }]} />
                    ))}

                    {floatingTexts.map((item) => (
                      <View key={item.id} style={[styles.floatingTextContainer, { top: item.y, left: item.x }]}>
                        <Text style={[styles.floatingText, { color: item.color }]}>{item.text}</Text>
                      </View>
                    ))}

                    <View style={[styles.mahasiswaCardContainer, { left: mahasiswaX }]}>
                      {/* Perbaikan Tipe ImageStyle */}
                      <Image 
                        source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' }} 
                        style={styles.mahasiswaImageAvatar as ImageStyle} 
                      />
                      <View style={styles.mahasiswaBadge}>
                        <Text style={styles.mahasiswaBadgeText}>Aktivis</Text>
                      </View>
                    </View>
                  </>
                )}
              </View>
            </ImageBackground>
          </TouchableWithoutFeedback>

          {/* Tombol Kontrol Bawah */}
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => setMahasiswaX((x) => Math.max(0, x - 35))}>
              <Text style={styles.buttonText}>◀ Kiri</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={handleShootAction}>
              <Text style={[styles.buttonText, { color: '#FACC15' }]}>🔥 Tembak! (Spasi)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={() => setMahasiswaX((x) => Math.min(280, x + 35))}>
              <Text style={styles.buttonText}>Kanan ▶</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    maxWidth: 580,
    borderWidth: 1,
    borderColor: '#dddad6',
  },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 6, overflow: 'hidden', paddingVertical: 10, paddingHorizontal: 4 },
  activeTabGradient: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', borderRadius: 6 },
  tabText: { color: '#6B7280', fontSize: 11, fontWeight: '700', textAlign: 'center' },
  tabTextActive: { color: '#FFFFFF', fontSize: 11, fontWeight: '900', textAlign: 'center' },
  
  card: { width: '100%', maxWidth: 580, backgroundColor: '#18181B', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  cardTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  
  immersiveWrapper: { width: '100%', maxWidth: 580, alignItems: 'center' },

  input: { backgroundColor: '#27272A', color: '#FFFFFF', padding: 12, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#3F3F46' },
  button: { backgroundColor: '#FF1236', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12 },
  resultBox: { marginTop: 16, padding: 12, backgroundColor: '#27272A', borderRadius: 8, borderWidth: 1, borderColor: '#3F3F46', alignItems: 'center' },
  resultText: { color: '#E4E4E7', fontSize: 13, textAlign: 'center' },
  infoText: { color: '#38BDF8', fontSize: 12, textAlign: 'center', marginBottom: 12, lineHeight: 18 },
  
  boardGrid: { flexDirection: 'row', flexWrap: 'wrap', width: 240, height: 240, alignSelf: 'center', marginTop: 10, backgroundColor: '#27272A', borderWidth: 2, borderColor: '#3F3F46' },
  cell: { width: '33.33%', height: '33.33%', borderWidth: 1, borderColor: '#3F3F46', justifyContent: 'center', alignItems: 'center' },
  cellText: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' },
  
  gameCanvasImmersive: { width: 360, height: 340, alignSelf: 'center', borderRadius: 16, borderWidth: 3, borderColor: '#DC2626', marginVertical: 4, overflow: 'hidden' },
  canvasOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.45)', position: 'relative' },
  
  arcadeNeonBorder: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 2, borderColor: '#FACC15', borderRadius: 14, pointerEvents: 'none', opacity: 0.8 },
  scanlineOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255, 255, 255, 0.02)', borderWidth: 0, pointerEvents: 'none' },

  hudContainer: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12, paddingTop: 10, zIndex: 10 },
  arcadeHudText: { color: '#FACC15', fontWeight: '900', fontSize: 12, backgroundColor: 'rgba(15, 23, 42, 0.9)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4, borderWidth: 1, borderColor: '#FACC15', letterSpacing: 1 },

  targetCardContainer: { position: 'absolute', width: 70, alignItems: 'center' },
  // Diubah ke tipe ImageStyle agar kompatibel dengan komponen <Image>
  targetImageAvatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: '#FFFFFF' } as ImageStyle,
  targetBadge: { marginTop: 3, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  targetBadgeText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 9, textAlign: 'center' },

  mahasiswaCardContainer: { position: 'absolute', bottom: 12, width: 70, alignItems: 'center' },
  // Diubah ke tipe ImageStyle agar kompatibel dengan komponen <Image>
  mahasiswaImageAvatar: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: '#38BDF8' } as ImageStyle,
  mahasiswaBadge: { marginTop: 3, backgroundColor: '#0284C7', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  mahasiswaBadgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: 'bold' },

  bulletEffect: { position: 'absolute', width: 6, height: 22, backgroundColor: '#FACC15', borderRadius: 3, shadowColor: '#FACC15', shadowOpacity: 0.9, shadowRadius: 6 },
  
  floatingTextContainer: { position: 'absolute', zIndex: 30 },
  // fontWeight diubah dari "950" menjadi "900" (nilai maksimum yang didukung React Native)
  floatingText: { fontSize: 14, fontWeight: '900', textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 } as TextStyle,

  overlayScreen: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(15, 23, 42, 0.95)', padding: 16, zIndex: 20 },
  overlayTitle: { fontSize: 16, fontWeight: '900', color: '#FACC15', marginBottom: 6, textAlign: 'center' },
  overlayDesc: { fontSize: 12, color: '#CBD5E1', textAlign: 'center', marginBottom: 16, lineHeight: 18 },
  startBtn: { backgroundColor: '#DC2626', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },

  controlRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', maxWidth: 360, marginTop: 12 },
  controlBtn: { flex: 1, backgroundColor: '#18181B', padding: 12, marginHorizontal: 4, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#3F3F46' },
});