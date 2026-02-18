import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../assets/css/Produk.css";

const TabelProduk = () => {
  const [produk, setProduk] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nama_produk: "",
    deskripsi: "",
    harga: "",
    gambar: null,
    no_wa: "",
  });

  const fetchProduk = async () => {
    try {
      const res = await api.get(`/produk`);
      setProduk(res.data.data || res.data); // Sesuaikan dengan response API
    } catch (err) {
      console.error("Error fetch produk:", err);
    }
  };

  useEffect(() => {
    fetchProduk();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, gambar: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("nama_produk", formData.nama_produk);
      data.append("deskripsi", formData.deskripsi);
      data.append("harga", formData.harga);
      data.append("no_wa", formData.no_wa);
      if (formData.gambar) data.append("gambar", formData.gambar);

      if (editingId) {
        await api.post(`/produk/${editingId}?_method=PUT`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Produk berhasil diperbarui!");
      } else {
        await api.post("/produk", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Produk berhasil ditambahkan!");
      }

      setShowModal(false);
      setEditingId(null);
      setFormData({
        nama_produk: "",
        deskripsi: "",
        harga: "",
        gambar: null,
        no_wa: "",
      });
      fetchProduk();
    } catch (error) {
      console.error("Gagal menyimpan produk:", error);
      alert("Gagal menyimpan produk. Silakan coba lagi.");
    }
  };

  const handleEdit = (data) => {
    setFormData({
      nama_produk: data.nama_produk,
      deskripsi: data.deskripsi,
      harga: data.harga,
      gambar: null,
      no_wa: data.no_wa || "",
    });
    setEditingId(data.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;
    try {
      await api.delete(`/produk/${id}`);
      alert("Produk berhasil dihapus!");
      fetchProduk();
    } catch (error) {
      console.error("Gagal menghapus produk:", error);
    }
  };

  return (
    <>
      <div className="tabel-produk-container">
        <div className="header-section">
          <h2 className="page-title">Daftar Produk</h2>
          <button onClick={() => setShowModal(true)} className="btn-tambah">
            <i className="fas fa-plus"></i>
            + Tambah Produk
          </button>
        </div>

        <div className="table-container">
          <table className="produk-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Produk</th>
                <th>Deskripsi</th>
                <th>Harga</th>
                <th>Gambar</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {produk.length > 0 ? (
                produk.map((item, index) => (
                  <tr key={item.id}>
                    <td className="text-center">{index + 1}</td>
                    <td className="nama-produk">{item.nama_produk}</td>
                    <td className="deskripsi">
                      <div className="truncate-text" title={item.deskripsi}>
                        {item.deskripsi}
                      </div>
                    </td>
                    <td className="harga">
                      Rp {Number(item.harga).toLocaleString("id-ID")}
                    </td>
                    <td className="gambar-cell">
                      {item.gambar ? (
                        <img
                          src={`http://localhost:8000/storage/${item.gambar}`}
                          alt={item.nama_produk}
                          className="product-image"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/80x80?text=No+Image";
                          }}
                        />
                      ) : (
                        <div className="no-image">No Image</div>
                      )}
                    </td>
                    <td className="aksi-cell">
                      <div className="button-group">
                        <button
                          onClick={() => handleEdit(item)}
                          className="btn-edit"
                          title="Edit Produk"
                        >
                          <i class="bi bi-pencil-square">Edit</i>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="btn-hapus"
                          title="Hapus Produk"
                        >
                          <i class="bi bi-x-square">Hapus</i>
                        </button>
                        {item.no_wa && (
                          <a
                            href={`https://wa.me/${item.no_wa}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-wa"
                            title="Hubungi via WhatsApp"
                          >
                            <i class="bi bi-whatsapp">Wa</i>
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">
                    <i className="fas fa-inbox"></i>
                    Belum ada data produk
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <hr />

        {/* Modal Tambah/Edit Produk */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>{editingId ? "Edit Produk" : "Tambah Produk"}</h3>
                <button
                  className="close-btn"
                  onClick={() => setShowModal(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group">
                  <label>Nama Produk</label>
                  <input
                    type="text"
                    name="nama_produk"
                    placeholder="Masukkan nama produk"
                    value={formData.nama_produk}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Deskripsi</label>
                  <textarea
                    name="deskripsi"
                    placeholder="Masukkan deskripsi produk"
                    value={formData.deskripsi}
                    onChange={handleChange}
                    rows="3"
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>Harga (Rp.)</label>
                  <input
                    type="number"
                    name="harga"
                    placeholder="Masukkan harga"
                    value={formData.harga}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Gambar Produk</label>
                  <input
                    type="file"
                    name="gambar"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="file-input"
                  />
                  <small className="file-hint">
                    Format: JPG, PNG, GIF (Max 2MB)
                  </small>
                </div>

                <div className="form-group">
                  <label>Nomor WhatsApp</label>
                  <input
                    type="text"
                    name="no_wa"
                    placeholder="Contoh: 628123456789"
                    value={formData.no_wa}
                    onChange={handleChange}
                  />
                  <small className="input-hint">
                    Nomor WhatsApp untuk kontak pembeli
                  </small>
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-cancel"
                  >
                    Batal
                  </button>
                  <button type="submit" className="btn-submit">
                    {editingId ? "Update" : "Simpan"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TabelProduk;
