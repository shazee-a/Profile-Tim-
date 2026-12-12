import base64
import io
import math
from typing import Dict, List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

app = FastAPI(title="Math Operator & Quiz API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== SCHEMAS ====================
class TriangleInput(BaseModel):
    alas: float
    tinggi: float

class CylinderInput(BaseModel):
    radius: float
    tinggi: float

class SquareInput(BaseModel):
    sisi: float

class CircleInput(BaseModel):
    radius: float

class VoteInput(BaseModel):
    olahraga: List[str]

class JawabanUser(BaseModel):
    soal_id: int
    pilihan_user: List[int]

# Schema baru untuk Tugas Branching (Percabangan)
class BilanganInput(BaseModel):
    bil1: float
    bil2: float

class PembelianInput(BaseModel):
    total_pembelian: float


# ==================== SCHEMAS DASHBOARD POLLING ====================
class DashboardPollCreate(BaseModel):
    name: str | None = None
    weight: float
    height: float
    shirt: str
    shoe: int
    blood: str

class DashboardPollItem(BaseModel):
    id: int
    name: str
    weight: float
    height: float
    shirt: str
    shoe: int
    blood: str

dashboard_polls_db: List[dict] = [
    {"id": 1, "name": "Raka", "weight": 58, "height": 168, "shirt": "M", "shoe": 41, "blood": "O"},
    {"id": 2, "name": "Nadia", "weight": 49, "height": 158, "shirt": "S", "shoe": 38, "blood": "A"},
    {"id": 3, "name": "Fajar", "weight": 74, "height": 175, "shirt": "XL", "shoe": 43, "blood": "B"},
    {"id": 4, "name": "Salsa", "weight": 54, "height": 162, "shirt": "M", "shoe": 39, "blood": "O"},
    {"id": 5, "name": "Dimas", "weight": 67, "height": 171, "shirt": "L", "shoe": 42, "blood": "AB"},
    {"id": 6, "name": "Ayu", "weight": 52, "height": 160, "shirt": "S", "shoe": 38, "blood": "A"},
    {"id": 7, "name": "Bagas", "weight": 81, "height": 178, "shirt": "XL", "shoe": 44, "blood": "O"},
    {"id": 8, "name": "Tari", "weight": 61, "height": 165, "shirt": "L", "shoe": 40, "blood": "B"},
    {"id": 9, "name": "Hendra", "weight": 65, "height": 170, "shirt": "L", "shoe": 42, "blood": "O"},
    {"id": 10, "name": "Putri", "weight": 47, "height": 156, "shirt": "S", "shoe": 37, "blood": "A"},
    {"id": 11, "name": "Ilham", "weight": 71, "height": 173, "shirt": "L", "shoe": 42, "blood": "B"},
    {"id": 12, "name": "Nisa", "weight": 56, "height": 163, "shirt": "M", "shoe": 39, "blood": "O"},
]

# ==================== DATABASE INITIALIZATION ====================
polling_db: Dict[str, int] = {
    "Badminton": 0,
    "Catur": 0,
    "Padel": 0,
    "Basket": 0,
    "Lari Marathon": 0
}

COLOR_MAP = {
    "Badminton": '#FF1236',
    "Catur": '#3B82F6',
    "Padel": '#10B981',
    "Basket": '#F59E0B',
    "Lari Marathon": '#8B5CF6'
}

SOAL_DATABASE = [
    {
        "id": 1,
        "tipe": "single",
        "pertanyaan": "Berapakah luas segitiga jika alasnya 10 cm dan tingginya 12 cm?",
        "pilihan": ["120 cm²", "60 cm²", "30 cm²", "50 cm²", "24 cm²"],
        "jawaban_benar": [1],
        "penjelasan": "Luas Segitiga = ½ × alas × tinggi = ½ × 10 × 12 = 60 cm²."
    },
    {
        "id": 2,
        "tipe": "single",
        "pertanyaan": "Berapakah volume tabung jika jari-jari (r) 7 cm dan tinggi (t) 10 cm? (π = 22/7)",
        "pilihan": ["1540 cm³", "154 cm³", "770 cm³", "440 cm³", "220 cm³"],
        "jawaban_benar": [0],
        "penjelasan": "Volume Tabung = π × r² × t = (22/7) × 7² × 10 = 1540 cm³."
    },
    {
        "id": 3,
        "tipe": "multiple",
        "pertanyaan": "Pilihlah SEMUA rumus matematika yang BENAR di bawah ini:",
        "pilihan": [
            "Luas Lingkaran = π × r²",
            "Luas Persegi = sisi × sisi",
            "Luas Segitiga = alas × tinggi",
            "Keliling Persegi = 4 × sisi",
            "Volume Tabung = ½ × π × r × t"
        ],
        "jawaban_benar": [0, 1, 3],
        "penjelasan": "Rumus yang benar adalah Luas Lingkaran (πr²), Luas Persegi (s²), dan Keliling Persegi (4s)."
    },
    {
        "id": 4,
        "tipe": "single",
        "pertanyaan": "Sebuah persegi memiliki luas 81 cm². Berapakah panjang sisinya?",
        "pilihan": ["7 cm", "8 cm", "9 cm", "10 cm", "81 cm"],
        "jawaban_benar": [2],
        "penjelasan": "Panjang sisi = √Luas = √81 = 9 cm."
    },
    {
        "id": 5,
        "tipe": "multiple",
        "pertanyaan": "Mana saja sifat-sifat yang dimiliki oleh bangun datar Lingkaran?",
        "pilihan": [
            "Memiliki simetri lipat tak terhingga",
            "Memiliki 4 titik sudut siku-siku",
            "Memiliki 1 titik pusat",
            "Jumlah sudut dalamnya 360°",
            "Memiliki 2 diagonal yang saling tegak lurus"
        ],
        "jawaban_benar": [0, 2, 3],
        "penjelasan": "Lingkaran memiliki simetri lipat tak hingga, 1 titik pusat, dan sudut penuh 360°."
    }
]

# ==================== HELPER GENERATE PIE CHART ====================
def generate_pie_chart_base64() -> str:
    active_items = {k: v for k, v in polling_db.items() if v > 0}
    if not active_items:
        return ""

    labels = list(active_items.keys())
    values = list(active_items.values())
    colors = [COLOR_MAP[label] for label in labels]

    fig, ax = plt.subplots(figsize=(5, 4.5), facecolor='none')
    wedges, texts, autotexts = ax.pie(
        values, labels=labels, autopct='%1.1f%%',
        startangle=140, colors=colors,
        wedgeprops=dict(edgecolor='white', linewidth=1.5)
    )
    for t in texts:
        t.set_color('#111827')
        t.set_fontsize(9)
        t.set_fontweight('bold')
    for at in autotexts:
        at.set_color('#ffffff')
        at.set_fontsize(9)
        at.set_fontweight('bold')

    ax.set_title("Hasil Polling Olahraga (Real-Time)", color='#111827', fontsize=12, fontweight='bold', pad=15)
    plt.tight_layout()

    buf = io.BytesIO()
    plt.savefig(buf, format='png', transparent=True, dpi=130)
    plt.close(fig)
    buf.seek(0)
    
    encoded = base64.b64encode(buf.read()).decode('utf-8')
    return f"data:image/png;base64,{encoded}"

# ==================== ENDPOINTS KALKULATOR ====================
@app.post("/api/v1/calculate/triangle")
def calculate_triangle(data: TriangleInput):
    return {"shape": "triangle", "area": round(0.5 * data.alas * data.tinggi, 2)}

@app.post("/api/v1/calculate/cylinder")
def calculate_cylinder(data: CylinderInput):
    return {"shape": "cylinder", "volume": round(math.pi * (data.radius ** 2) * data.tinggi, 2)}

@app.post("/api/v1/calculate/square")
def calculate_square(data: SquareInput):
    return {"shape": "square", "area": round(data.sisi * data.sisi, 2)}

@app.post("/api/v1/calculate/circle")
def calculate_circle(data: CircleInput):
    return {"shape": "circle", "area": round(math.pi * (data.radius ** 2), 2)}

# ==================== ENDPOINTS KUESIONER & POLLING ====================
@app.get("/api/v1/questionnaire/questions")
def get_questions():
    questions_data = []
    for q in SOAL_DATABASE:
        item = q.copy()
        item.pop("jawaban_benar", None)
        item.pop("penjelasan", None)
        questions_data.append(item)
    return {"questions": questions_data}

@app.post("/api/v1/questionnaire/verify")
def verify_answer(user_ans: JawabanUser):
    soal = next((q for q in SOAL_DATABASE if q["id"] == user_ans.soal_id), None)
    if not soal:
        raise HTTPException(status_code=404, detail="Soal tidak ditemukan")

    is_correct = set(soal["jawaban_benar"]) == set(user_ans.pilihan_user)
    return {
        "soal_id": soal["id"],
        "is_correct": is_correct,
        "jawaban_benar_index": soal["jawaban_benar"],
        "penjelasan": soal["penjelasan"]
    }

@app.get("/api/v1/polling/chart")
def get_polling_chart():
    return {"votes": polling_db, "chart_image": generate_pie_chart_base64()}

@app.post("/api/v1/polling/vote")
def submit_vote(vote: VoteInput):
    for item in vote.olahraga:
        if item in polling_db:
            polling_db[item] += 1
    return {"message": "Vote berhasil", "votes": polling_db, "chart_image": generate_pie_chart_base64()}


# ==================== ENDPOINTS TUGAS BRANCHING (PERCABANGAN & SWITCH-CASE) ====================

# 1. Penggunaan IF (Maksimal & Minimal 2 Bilangan)
@app.post("/api/v1/branching/max-min")
def tentukan_max_min(data: BilanganInput):
    if data.bil1 > data.bil2:
        nilai_max = data.bil1
        nilai_min = data.bil2
        keterangan = "Bilangan pertama lebih besar dari bilangan kedua."
    else:
        nilai_max = data.bil2
        nilai_min = data.bil1
        keterangan = "Bilangan kedua lebih besar atau sama dengan bilangan pertama."
        
    return {
        "metode": "IF Biasa",
        "bilangan_1": data.bil1,
        "bilangan_2": data.bil2,
        "nilai_maksimal": nilai_max,
        "nilai_minimal": nilai_min,
        "keterangan": keterangan
    }

# 2. Penggunaan Nested IF (Diskon Bertingkat)
@app.post("/api/v1/branching/nested-if")
def hitung_diskon_nested_if(data: PembelianInput):
    total = data.total_pembelian
    
    if total >= 1500000:
        diskon_persen = 30
    else:
        if total >= 1000000:
            diskon_persen = 20
        else:
            if total >= 500000:
                diskon_persen = 10
            else:
                diskon_persen = 0
                
    nilai_diskon = total * (diskon_persen / 100)
    total_bayar = total - nilai_diskon
    
    return {
        "metode": "Nested IF",
        "pembelian_sebelum_diskon": total,
        "diskon_persen": diskon_persen,
        "nilai_diskon": nilai_diskon,
        "total_yang_harus_dibayar": total_bayar
    }

# 3. Penggunaan Switch-Case (Match-Case Python untuk Diskon)
@app.post("/api/v1/branching/switch-case")
def hitung_diskon_switch_case(data: PembelianInput):
    total = data.total_pembelian
    
    match total:
        case t if t >= 1500000:
            diskon_persen = 30
        case t if t >= 1000000:
            diskon_persen = 20
        case t if t >= 500000:
            diskon_persen = 10
        case _:
            diskon_persen = 0
            
    nilai_diskon = total * (diskon_persen / 100)
    total_bayar = total - nilai_diskon
    
    return {
        "metode": "Switch-Case (Match-Case)",
        "pembelian_sebelum_diskon": total,
        "diskon_persen": diskon_persen,
        "nilai_diskon": nilai_diskon,
        "total_yang_harus_dibayar": total_bayar
    }

# ==================== ENDPOINTS TUGAS GAMES ====================

# Database simulasi sederhana di memori untuk menyimpan high score game
games_score_db: Dict[str, int] = {
    "tebak_angka_best_score": 0,
    "tictactoe_wins_x": 0,
    "tictactoe_wins_o": 0
}

class ScoreInput(BaseModel):
    game_name: str
    score: int

@app.get("/api/v1/games/scores")
def get_game_scores():
    return {"scores": games_score_db}

@app.post("/api/v1/games/score")
def update_game_score(data: ScoreInput):
    if data.game_name in games_score_db:
        games_score_db[data.game_name] = data.score
        return {"message": "Skor berhasil diperbarui", "scores": games_score_db}
    raise HTTPException(status_code=404, detail="Kategori game tidak ditemukan")

# ==================== ENDPOINTS TUGAS DERET BILANGAN (PERULANGAN) ====================

@app.get("/api/v1/looping/bulat")
def deret_bilangan_bulat():
    """1. Bilangan Bulat menggunakan for (20 angka pertama: 1 s.d. 20)"""
    hasil = []
    for i in range(1, 21):
        hasil.append(i)
    return {
        "metode": "Perulangan For",
        "deskripsi": "Bilangan Bulat 1 sampai 20",
        "deret": hasil
    }

@app.get("/api/v1/looping/ganjil")
def deret_bilangan_ganjil():
    """2. Bilangan Ganjil menggunakan while (20 angka ganjil pertama)"""
    hasil = []
    i = 1
    while len(hasil) < 20:
        if i % 2 != 0:
            hasil.append(i)
        i += 1
    return {
        "metode": "Perulangan While",
        "deskripsi": "20 Angka Ganjil Pertama",
        "deret": hasil
    }

@app.get("/api/v1/looping/fibonacci")
def deret_bilangan_fibonacci():
    """3. Bilangan Fibonacci menggunakan simulasi do-while (20 angka pertama)"""
    hasil = []
    n = 20
    if n > 0:
        a, b = 0, 1
        count = 0
        while True:  # Simulasi do-while di Python
            if count == 0:
                hasil.append(0)
            elif count == 1:
                hasil.append(1)
            else:
                next_val = a + b
                a = b
                b = next_val
                hasil.append(next_val)
            count += 1
            if count >= n:
                break
    return {
        "metode": "Perulangan Do-While (Simulasi)",
        "deskripsi": "20 Deret Angka Fibonacci Pertama",
        "deret": hasil
    }

@app.get("/api/v1/looping/prima")
def deret_bilangan_prima():
    """4. Bilangan Prima (20 angka prima pertama)"""
    hasil = []
    num = 2
    while len(hasil) < 20:
        is_prime = True
        i = 2
        while i * i <= num:
            if num % i == 0:
                is_prime = False
                break
            i += 1
        if is_prime:
            hasil.append(num)
        num += 1
    return {
        "metode": "Algoritma Bilangan Prima",
        "deskripsi": "20 Angka Prima Pertama",
        "deret": hasil
    }

# ==================== ENDPOINTS DASHBOARD POLLING ====================
@app.get("/api/v1/dashboard/polls", response_model=List[DashboardPollItem])
def get_dashboard_polls():
    return dashboard_polls_db

@app.post("/api/v1/dashboard/polls", response_model=DashboardPollItem)
def create_dashboard_poll(payload: DashboardPollCreate):
    clean_name = (payload.name or "").strip() or f"Peserta {len(dashboard_polls_db) + 1}"
    new_item = {
        "id": int(math.fmod(len(dashboard_polls_db) + 101, 1000000)) + len(dashboard_polls_db) * 10,
        "name": clean_name,
        "weight": payload.weight,
        "height": payload.height,
        "shirt": payload.shirt,
        "shoe": payload.shoe,
        "blood": payload.blood,
    }
    dashboard_polls_db.append(new_item)
    return new_item

@app.post("/api/v1/dashboard/polls/reset", response_model=List[DashboardPollItem])
def reset_dashboard_polls():
    global dashboard_polls_db
    dashboard_polls_db = [
        {"id": 1, "name": "Raka", "weight": 58, "height": 168, "shirt": "M", "shoe": 41, "blood": "O"},
        {"id": 2, "name": "Nadia", "weight": 49, "height": 158, "shirt": "S", "shoe": 38, "blood": "A"},
        {"id": 3, "name": "Fajar", "weight": 74, "height": 175, "shirt": "XL", "shoe": 43, "blood": "B"},
        {"id": 4, "name": "Salsa", "weight": 54, "height": 162, "shirt": "M", "shoe": 39, "blood": "O"},
        {"id": 5, "name": "Dimas", "weight": 67, "height": 171, "shirt": "L", "shoe": 42, "blood": "AB"},
        {"id": 6, "name": "Ayu", "weight": 52, "height": 160, "shirt": "S", "shoe": 38, "blood": "A"},
        {"id": 7, "name": "Bagas", "weight": 81, "height": 178, "shirt": "XL", "shoe": 44, "blood": "O"},
        {"id": 8, "name": "Tari", "weight": 61, "height": 165, "shirt": "L", "shoe": 40, "blood": "B"},
        {"id": 9, "name": "Hendra", "weight": 65, "height": 170, "shirt": "L", "shoe": 42, "blood": "O"},
        {"id": 10, "name": "Putri", "weight": 47, "height": 156, "shirt": "S", "shoe": 37, "blood": "A"},
        {"id": 11, "name": "Ilham", "weight": 71, "height": 173, "shirt": "L", "shoe": 42, "blood": "B"},
        {"id": 12, "name": "Nisa", "weight": 56, "height": 163, "shirt": "M", "shoe": 39, "blood": "O"},
    ]
    return dashboard_polls_db
