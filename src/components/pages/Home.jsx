import { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [namaPasien, setNamaPasien] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://127.0.0.1:8000/api/laporan/kunjungan";

  const getData = async () => {
    setLoading(true);
    setError("");

    const params = new URLSearchParams();

    // tanggal opsional
    if (startDate && endDate) {
      params.append("start_date", startDate);
      params.append("end_date", endDate);
    }

    if (namaPasien) {
      params.append("nama_pasien", namaPasien);
    }

    try {
      const res = await fetch(`${API_URL}?${params.toString()}`);

      if (!res.ok) {
        throw new Error("Gagal mengambil data dari server");
      }

      const json = await res.json();

      console.log("DATA API:", json);

      setData(Array.isArray(json) ? json : []);
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat mengambil data");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // load awal (opsional)
  useEffect(() => {
    getData();
  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">
          Laporan Kunjungan Pasien
        </h1>

        <button
            onClick={() => setOpen(true)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 mb-4">
            Tambah Pasien
        </button>

        {/* FILTER */}
        <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="date"
            className="border rounded p-2"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            className="border rounded p-2"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <input
            type="text"
            placeholder="Nama pasien"
            className="border rounded p-2"
            value={namaPasien}
            onChange={(e) => setNamaPasien(e.target.value)}
          />
          <button
            onClick={getData}
            className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
          >
            Cari
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Tanggal</th>
                <th className="p-3 text-left">No RM</th>
                <th className="p-3 text-left">Nama Pasien</th>
                <th className="p-3 text-left">Dokter</th>
                <th className="p-3 text-left">Poli</th>
                <th className="p-3 text-left">Diagnosa</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="6" className="p-4 text-center">
                    Loading...
                  </td>
                </tr>
              )}

              {!loading && data.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-4 text-center">
                    Tidak ada data
                  </td>
                </tr>
              )}

              {Array.isArray(data) &&
                data.map((row, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-3">
                      {row.tgl_registrasi
                        ? new Date(row.tgl_registrasi).toLocaleDateString(
                            "id-ID"
                          )
                        : "-"}
                    </td>
                    <td className="p-3">{row.no_rekam_medis}</td>
                    <td className="p-3">{row.nama_pasien}</td>
                    <td className="p-3">{row.nm_dokter || "-"}</td>
                    <td className="p-3">{row.nm_poli}</td>
                    <td className="p-3">{row.ket_diagnosa || "-"}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
