import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../assets/css/PendudukPage.css";

const PendudukPage = () => {
  const [penduduk, setPenduduk] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    jumlah_penduduk: "",
    laki_laki: "",
    perempuan: "",
    kepala_keluarga: "",
    penduduk_sementara: "",
    mutasi_penduduk: "",
  });

  const fetchPenduduk = async () => {
    try {
      const res = await api.get(`/penduduk`);
      setPenduduk(res.data);
    } catch (err) {
      console.error("Error fetch berita:", err);
    }
  };

  useEffect(() => {
    fetchPenduduk();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/penduduk/${editingId}`, formData);
        alert("Data berhasil diperbarui!");
      } else {
        await api.post("/penduduk", formData);
        alert("Data berhasil ditambahkan!");
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({
        jumlah_penduduk: "",
        laki_laki: "",
        perempuan: "",
        kepala_keluarga: "",
        penduduk_sementara: "",
        mutasi_penduduk: "",
      });
      fetchPenduduk();
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
    }
  };

  const handleEdit = (data) => {
    setFormData({
      jumlah_penduduk: data.jumlah_penduduk,
      laki_laki: data.laki_laki,
      perempuan: data.perempuan,
      kepala_keluarga: data.kepala_keluarga,
      penduduk_sementara: data.penduduk_sementara,
      mutasi_penduduk: data.mutasi_penduduk,
    });
    setEditingId(data.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus data ini?")) return;
    try {
      await api.delete(`/penduduk/${id}`);
      alert("Data berhasil dihapus!");
      fetchPenduduk();
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  return (
    <>
      {/* Data Penduduk Section */}
      <div className="card shadow border-0">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>📊 Data Penduduk</h4>
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Tambah Data
            </button>
          </div>

          {/* Tabel Data Penduduk */}
          <div className="table-responsive">
            <table className="table table-striped table-bordered text">
              <thead className="table-light">
                <tr>
                  <th>No</th>
                  <th>Jumlah Penduduk</th>
                  <th>Laki-laki</th>
                  <th>Perempuan</th>
                  <th>Kepala Keluarga</th>
                  <th>Penduduk Sementara</th>
                  <th>Mutasi Penduduk</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {penduduk.length > 0 ? (
                  penduduk.map((p, index) => (
                    <tr key={p.id}>
                      <td>{index + 1}</td>
                      <td>{p.jumlah_penduduk}</td>
                      <td>{p.laki_laki}</td>
                      <td>{p.perempuan}</td>
                      <td>{p.kepala_keluarga}</td>
                      <td>{p.penduduk_sementara}</td>
                      <td>{p.mutasi_penduduk}</td>
                      <td className="text-left">
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() => handleEdit(p)}
                             style={{ minWidth: '60px' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(p.id)}
                               style={{ minWidth: '60px' }}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8">Belum ada data.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Tambah/Edit Data Penduduk */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h4 className="mb-3">
              {editingId ? "Edit Data Penduduk" : "Tambah Data Penduduk"}
            </h4>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {Object.keys(formData).map((key) => (
                  <div className="col-md-6" key={key}>
                    <label className="form-label text-capitalize">
                      {key.replace("_", " ")}
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name={key}
                      value={formData[key]}
                      onChange={handleChange}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 text-end">
                <button
                  type="button"
                  className="btn btn-secondary me-2"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? "Update" : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PendudukPage;
