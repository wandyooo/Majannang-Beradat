import { useState, useEffect } from "react";
import api from "../../api/axios";
import '../../assets/css/ModalBerita.css';

const ModalBerita = ({ fetchBeritas, editing, setEditing, closeModal }) => {
  const [formData, setFormData] = useState({
    judul: "",
    tanggal: "",
    deskripsi: "",
    gambar: null,
  });

  // 🔁 Isi form jika sedang mode edit
  useEffect(() => {
    if (editing) {
      setFormData({
        judul: editing.judul || "",
        tanggal: editing.tanggal || "",
        deskripsi: editing.deskripsi || "",
        gambar: null,
      });
    }
  }, [editing]);

  // 🔄 Reset form
  const resetForm = () => {
    setFormData({
      judul: "",
      tanggal: "",
      deskripsi: "",
      gambar: null,
    });
    setEditing(null);
  };

  // 🔁 Handle input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "gambar") {
      setFormData({ ...formData, gambar: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ❌ Tutup modal
  const handleCloseModal = () => {
    resetForm();
    closeModal();
  };

  // 💾 Simpan data
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("judul", formData.judul);
    data.append("tanggal", formData.tanggal);
    data.append("deskripsi", formData.deskripsi);
    if (formData.gambar) data.append("gambar", formData.gambar);

    try {
      if (editing) {
        await api.post(`/berita/${editing.id_berita}?_method=PUT`, data);
      } else {
        await api.post("/berita", data);
      }

      resetForm();
      fetchBeritas();
      closeModal();
    } catch (err) {
      console.error("Error submit berita:", err.response || err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editing ? "Edit Berita" : "Tambah Berita"}</h3>
          <button
            type="button"
            className="close-btn"
            onClick={handleCloseModal}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label className="form-label">Judul Berita</label>
            <input
              type="text"
              name="judul"
              value={formData.judul}
              onChange={handleChange}
              className="form-control"
              placeholder="Masukkan judul berita"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tanggal</label>
            <input
              type="date"
              name="tanggal"
              value={formData.tanggal}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Deskripsi</label>
            <textarea
              name="deskripsi"
              value={formData.deskripsi}
              onChange={handleChange}
              className="form-control"
              rows="4"
              placeholder="Masukkan deskripsi berita"
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Gambar</label>
            <input
              type="file"
              name="gambar"
              onChange={handleChange}
              className="file-input"
              accept="image/*"
            />
            <small className="file-hint">
              Format: JPG, PNG, GIF (Maksimal 2MB)
            </small>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={handleCloseModal}
            >
              Batal
            </button>
            <button type="submit" className="btn-submit">
              {editing ? "Update Berita" : "Simpan Berita"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalBerita;