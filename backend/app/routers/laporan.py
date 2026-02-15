from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.database import SessionLocal
from datetime import date
from typing import Optional



router = APIRouter(prefix="/api/laporan", tags=["Laporan"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ==================================================
# LAPORAN DETAIL KUNJUNGAN PASIEN
# TANGGAL TIDAK WAJIB
# ==================================================
@router.get("/kunjungan")
def laporan_kunjungan(
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    nama_pasien: Optional[str] = None,
    nama_dokter: Optional[str] = None,
    db: Session = Depends(get_db)
):
    sql = """
    SELECT
        rp.tgl_registrasi,
        p.no_rekam_medis,
        p.nama_pasien,
        d.nm_dokter,
        po.nm_poli,
        pp.ket_diagnosa
    FROM registrasi_pasien rp
    JOIN pasien p
        ON p.no_rekam_medis = rp.no_rekam_medis
    JOIN poli po
        ON po.id_poli = rp.id_poli_tujuan
    LEFT JOIN periksa_pasien pp
        ON pp.no_rekam_medis = p.no_rekam_medis
    LEFT JOIN dokter d
        ON d.kd_dokter = pp.kd_dokter
    WHERE 1=1
    """

    params = {}


    if start_date and end_date:
        sql += " AND rp.tgl_registrasi BETWEEN :start_date AND :end_date"
        params["start_date"] = start_date
        params["end_date"] = end_date

    
    if nama_pasien:
        sql += " AND LOWER(p.nama_pasien) LIKE LOWER(:nama_pasien)"
        params["nama_pasien"] = f"%{nama_pasien}%"

    
    if nama_dokter:
        sql += " AND d.nm_dokter = :nama_dokter"
        params["nama_dokter"] = nama_dokter

    # optional: urutkan
    sql += " ORDER BY rp.tgl_registrasi DESC"

    result = db.execute(text(sql), params).mappings().all()
    return result
