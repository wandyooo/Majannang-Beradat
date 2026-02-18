import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Header from "../common/Header";
import Footer from "../common/Footer";

const DetailBerita = () => {
  const [beritas, setBeritas] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  const fetchBeritas = async () => {
    try {
      const res = await api.get("/berita?role=admin_desa");
      setBeritas(res.data);
    } catch (err) {
      console.error("Error fetch berita:", err);
    }
  };

  useEffect(() => {
    fetchBeritas();
  }, []);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = beritas.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(beritas.length / itemsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <>
      <Header />
      <hr />

      <section className="section-3 bg-light py-5">
        <div className="container-fluid py-5">
          <div className="section-header text-center">
            <span>Berita</span>
            <h2>Berita dan Informasi Desa</h2>
            <p>
              Jelajahi berita dan kegiatan terbaru di Desa Majannang yang penuh
              semangat gotong royong dan inovasi.
            </p>
          </div>

          {/* Pagination Info */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="pagination-info">
              Menampilkan {currentItems.length} dari {beritas.length} berita
            </div>
            <div className="pagination-controls">
              <button
                className="btn btn-outline-primary btn-sm me-2"
                onClick={prevPage}
                disabled={currentPage === 1}
              >
                <i className="fas fa-chevron-left"></i> Sebelumnya
              </button>
              <span className="mx-2">
                Halaman {currentPage} dari {totalPages}
              </span>
              <button
                className="btn btn-outline-primary btn-sm ms-2"
                onClick={nextPage}
                disabled={currentPage === totalPages}
              >
                Selanjutnya <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>

          {/* Daftar Berita */}
          <div className="row g-4">
            {currentItems.length > 0 ? (
              currentItems.map((b) => (
                <div className="col-md-4 mb-1" key={b.id}>
                  <div className="item position-relative">
                    <div className="service-image">
                      <img
                        src={
                          b.gambar ||
                          "https://via.placeholder.com/400x250?text=Tidak+Ada+Gambar"
                        }
                        alt={b.judul}
                        className="w-100"
                        style={{
                          objectFit: "cover",
                          height: "500px",
                          transition: "transform 0.3s ease",
                        }}
                      />
                    </div>
                    <div className="service-body">
                      <h3 className="mb-1">{b.judul}</h3>
                      <small className="text">{b.tanggal}</small>
                      <p className="mt-2 small">
                        {b.deskripsi.length > 100
                          ? b.deskripsi.slice(0, 100) + "..."
                          : b.deskripsi}
                      </p>
                      <Link
                        to={`/berita/${b.id_berita}`}
                        className="btn btn-primary btn-sm"
                      >
                        Selengkapnya
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">Belum ada berita.</p>
            )}
          </div>

          {/* Pagination Number */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center align-items-center mt-4">
              <nav>
                <ul className="pagination">
                  <li
                    className={`page-item ${
                      currentPage === 1 ? "disabled" : ""
                    }`}
                  >
                    <button className="page-link" onClick={prevPage}>
                      <i className="fas fa-chevron-left"></i>
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <li
                        key={page}
                        className={`page-item ${
                          currentPage === page ? "active" : ""
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      </li>
                    )
                  )}

                  <li
                    className={`page-item ${
                      currentPage === totalPages ? "disabled" : ""
                    }`}
                  >
                    <button className="page-link" onClick={nextPage}>
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DetailBerita;
