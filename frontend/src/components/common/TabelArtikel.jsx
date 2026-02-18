import { useState, useEffect } from "react";
import api from "../../api/axios"; // pastikan ini mengarah ke file axios instance
import { Modal, Button, Form } from "react-bootstrap"; // gunakan react-bootstrap

const TabelArtikel = () => {
  const [artikel, setArtikel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ judul: "", file: null });
  const [editingId, setEditingId] = useState(null);

  // Fetch artikel
  const fetchArtikel = async () => {
    try {
      setLoading(true);
      const res = await api.get("/artikel");
      setArtikel(res.data);
    } catch (err) {
      console.error("Gagal memuat artikel:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtikel();
  }, []);

  // Handle modal
  const handleClose = () => {
    setShowModal(false);
    setFormData({ judul: "", file: null });
    setEditingId(null);
  };
  const handleShow = (artikel = null) => {
    if (artikel) {
      setEditingId(artikel.id);
      setFormData({ judul: artikel.judul, file: null });
    }
    setShowModal(true);
  };

const handleChange = (e) => {
  const { name, files, value } = e.target;
  if (name === "file") {
    if (files[0] && files[0].size > 5 * 1024 * 1024) { // 5MB
      alert("File terlalu besar! Maks 5MB.");
      return;
    }
    setFormData({ ...formData, file: files[0] });
  } else {
    setFormData({ ...formData, [name]: value });
  }
};


  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("judul", formData.judul);
      if (formData.file) data.append("file", formData.file);

      if (editingId) {
        await api.post(`/artikel/${editingId}?_method=PUT`, data);
      } else {
        await api.post("/artikel", data);
      }
      fetchArtikel();
      handleClose();
    } catch (error) {
      if (error.response) {
        console.log("Validation errors:", error.response.data);
      }
    }
  };

  // Delete artikel
  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus artikel ini?")) {
      try {
        await api.delete(`/artikel/${id}`);
        fetchArtikel();
      } catch (err) {
        console.error("Gagal menghapus artikel:", err);
      }
    }
  };

  return (
    <div className="container">
      <h2>Daftar Artikel</h2>
      <Button className="mb-3" onClick={() => handleShow()}>
        Tambah Artikel
      </Button>

      {loading ? (
        <p>Memuat artikel...</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>No</th>
              <th>Judul</th>
              <th>File</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {artikel.length > 0 ? (
              artikel.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.judul}</td>
                  <td>
                    {item.file && (
                      <a
                        href={`http://localhost:8000/storage/${item.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat File
                      </a>
                    )}
                  </td>
                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleShow(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  Tidak ada artikel
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingId ? "Edit Artikel" : "Tambah Artikel"}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Judul</Form.Label>
              <Form.Control
                type="text"
                name="judul"
                value={formData.judul}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>File</Form.Label>
              <Form.Control type="file" name="file" onChange={handleChange} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Batal
            </Button>
            <Button variant="primary" type="submit">
              Simpan
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default TabelArtikel;
