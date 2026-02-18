import { useState, useEffect } from "react";
import api from "../../api/axios";
import "bootstrap/dist/css/bootstrap.min.css";
import ModalBerita from "./ModalBerita";

const TabelBeritaNirannuang = () => {
  const [beritas, setBeritas] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Ambil daftar berita
  const storedUser = JSON.parse(sessionStorage.getItem("user") || "{}");
  const role = storedUser?.role;
  console.log("ROLE LOGIN SAAT INI:", role);
  const fetchBeritas = async () => {
    try {
      const res = await api.get(`/berita?role=admin_karang_taruna`);
      setBeritas(res.data);
    } catch (err) {
      console.error("Error fetch berita:", err);
    }
  };

  // Hapus berita
  const deleteBerita = async (id) => {
    if (!window.confirm("Yakin ingin menghapus berita ini?")) return;
    try {
      await api.delete(`/berita/${id}`);
      fetchBeritas();
    } catch (err) {
      console.error("Error hapus berita:", err);
    }
  };

  useEffect(() => {
    fetchBeritas();
  }, []);

  const handleEdit = (b) => {
    setEditing(b);
    setShowModal(true);
  };

  const handleTambah = () => {
    setEditing(null);
    setShowModal(true);
  };
  return (
    <>
      <div className="card shadow border-0">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>Tabel Berita</h4>
            <button className="btn btn-primary" onClick={handleTambah}>
              +Tambah Berita
            </button>
          </div>
          <div className="table-responsive">
            {/* */}
            <table className="table table-bordered align-middle">
              <thead
                className="table-light"
                style={{ backgroundColor: "black" }}
              >
                <tr className="text-center">
                  <th>No</th>
                  <th>Judul</th>
                  <th>Tanggal</th>
                  <th>Deskripsi</th>
                  <th>Gambar</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {beritas.map((b, index) => (
                  <tr key={b.id}>
                    <td className="text-center">{index + 1}</td>
                    <td>{b.judul}</td>
                    <td>{b.tanggal}</td>
                    <td>{b.deskripsi}</td>
                    <td className="text-center">
                      {b.gambar ? (
                        <img
                          src={
                            b.gambar ||
                            "https://via.placeholder.com/400x250?text=Tidak+Ada+Gambar"
                          }
                          alt="Gambar"
                          width="80"
                          className="rounded"
                        />
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td className="text">
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => handleEdit(b)}
                        style={{ minWidth: "60px" }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteBerita(b.id_berita)}
                        style={{ minWidth: "60px" }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {beritas.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">
                      Belum ada berita
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL TAMBAH / EDIT BERITA */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h4 className="mb-3">
              {editing ? "Edit Berita" : "Tambah Berita Baru"}
            </h4>
            <ModalBerita
              fetchBeritas={fetchBeritas}
              editing={editing}
              setEditing={setEditing}
              closeModal={() => setShowModal(false)}
            />
            <div className="text-end mt-3">
              <button
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                <i className="fas fa-times me-1"></i> Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TabelBeritaNirannuang;
