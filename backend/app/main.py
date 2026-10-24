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


<<<<<<< HEAD

# --- Model Input Data (Pydantic) ---
class CompareInput(BaseModel):
    bilangan_1: float
    bilangan_2: float

class DiskonInput(BaseModel):
    total_pembelian: float


# ---  Penentuan Nilai Maksimal & Minimal (Penggunaan IF) ---
@app.post("/api/v1/branching/max-min")
def cek_maksimal_minimal(data: CompareInput):
    if data.bilangan_1 > data.bilangan_2:
        maksimal = data.bilangan_1
        minimal = data.bilangan_2
        keterangan = "Bilangan pertama lebih besar dari bilangan kedua."
    elif data.bilangan_2 > data.bilangan_1:
        maksimal = data.bilangan_2
        minimal = data.bilangan_1
        keterangan = "Bilangan kedua lebih besar dari bilangan pertama."
    else:
        maksimal = data.bilangan_1
        minimal = data.bilangan_2
        keterangan = "Kedua bilangan bernilai sama."

    return {
        "maksimal": maksimal,
        "minimal": minimal,
        "keterangan": keterangan
    }


# --- Penentuan Diskon (Penggunaan Nested IF) ---
@app.post("/api/v1/branching/diskon-if")
def hitung_diskon_nested_if(data: DiskonInput):
    pembelian = data.total_pembelian
    
    # Logika Nested IF / If Bertingkat
    if pembelian >= 1500000:
        persen_diskon = 0.30
    elif pembelian >= 1000000:
        persen_diskon = 0.20
    elif pembelian >= 500000:
        persen_diskon = 0.10
    else:
        persen_diskon = 0.0

    nilai_diskon = pembelian * persen_diskon
    total_bayar = pembelian - nilai_diskon

    return {
        "pembelian_sebelum_diskon": pembelian,
        "persen_diskon": int(persen_diskon * 100),
=======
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
        "metode": "Cascading IF",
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
>>>>>>> 595a62e (feature(branching): Cascading if-else & switching)
        "nilai_diskon": nilai_diskon,
        "total_yang_harus_dibayar": total_bayar
    }

<<<<<<< HEAD

# ---  Penentuan Diskon (Penggunaan Switch-Case / Match-Case) ---
@app.post("/api/v1/branching/diskon-switch")
def hitung_diskon_switch_case(data: DiskonInput):
    pembelian = data.total_pembelian

    # Simulasi Switch-Case di Python (Match-Case)
    match pembelian:
        case p if p >= 1500000:
            persen_diskon = 0.30
            kategori = ">= Rp 1.5 Juta"
        case p if 1000000 <= p < 1500000:
            persen_diskon = 0.20
            kategori = "Rp 1 Juta s/d < Rp 1.5 Juta"
        case p if 500000 <= p < 1000000:
            persen_diskon = 0.10
            kategori = "Rp 500 Rb s/d < Rp 1 Juta"
        case _:
            persen_diskon = 0.0
            kategori = "< Rp 500 Rb"

    nilai_diskon = pembelian * persen_diskon
    total_bayar = pembelian - nilai_diskon

    return {
        "metode": "Switch-Case",
        "kategori": kategori,
        "pembelian_sebelum_diskon": pembelian,
        "persen_diskon": int(persen_diskon * 100),
=======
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
>>>>>>> 595a62e (feature(branching): Cascading if-else & switching)
        "nilai_diskon": nilai_diskon,
        "total_yang_harus_dibayar": total_bayar
    }