import { useState } from "react"

// Dummy data dokter per poli
const doctors = {
  umum: ["Dr. Andi", "Dr. Siti", "Dr. Budi"],
  gigi: ["Drg. Rina", "Drg. Agus"],
  anak: ["Dr. Maya", "Dr. Putri"],
  kandungan: ["Dr. Lina", "Dr. Hendra"],
}

export default function RegistPasien({ open, onClose }) {
  const [form, setForm] = useState({
    name: "",
    nik: "",
    gender: "",
    birthDate: "",
    phone: "",
    address: "",
    complaint: "",
    poli: "",
    doctor: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "poli" ? { doctor: "" } : {}),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Patient Data:", form)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">

      <div className="bg-white rounded-xl shadow-lg w-full max-w-3xl p-6 relative animate-scaleIn">

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">Registrasi Pasien Rumah Sakit</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Nama */}
          <div>
            <label className="text-sm font-medium">Nama Lengkap</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="input"
              placeholder="Nama pasien"
            />
          </div>

          {/* NIK */}
          <div>
            <label className="text-sm font-medium">NIK</label>
            <input
              name="nik"
              value={form.nik}
              onChange={handleChange}
              className="input"
              placeholder="16 digit"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm font-medium">Jenis Kelamin</label>
            <select name="gender" value={form.gender} onChange={handleChange} className="input">
              <option value="">Pilih</option>
              <option value="male">Laki-laki</option>
              <option value="female">Perempuan</option>
            </select>
          </div>

          {/* Birth Date */}
          <div>
            <label className="text-sm font-medium">Tanggal Lahir</label>
            <input
              type="date"
              name="birthDate"
              value={form.birthDate}
              onChange={handleChange}
              className="input"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm font-medium">No. HP</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="input"
              placeholder="08xxxx"
            />
          </div>

          {/* Poli */}
          <div>
            <label className="text-sm font-medium">Poli Tujuan</label>
            <select name="poli" value={form.poli} onChange={handleChange} className="input">
              <option value="">Pilih Poli</option>
              <option value="umum">Poli Umum</option>
              <option value="gigi">Poli Gigi</option>
              <option value="anak">Poli Anak</option>
              <option value="kandungan">Poli Kandungan</option>
            </select>
          </div>

          {/* Doctor */}
          <div>
            <label className="text-sm font-medium">Dokter Pilihan</label>
            <select
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              className="input"
              disabled={!form.poli}
            >
              <option value="">Pilih Dokter</option>
              {form.poli &&
                doctors[form.poli].map((doc) => (
                  <option key={doc} value={doc}>
                    {doc}
                  </option>
                ))}
            </select>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium">Alamat</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              className="input"
              rows="2"
            />
          </div>

          {/* Complaint */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium">Keluhan</label>
            <textarea
              name="complaint"
              value={form.complaint}
              onChange={handleChange}
              className="input"
              rows="3"
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
            <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
              Simpan Registrasi
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}
