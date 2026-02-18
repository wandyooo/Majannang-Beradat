import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Header from "../common/Header";
import Footer from "../common/Footer";

const Market = () => {
  const [produk, setProduk] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  const fetchProduk = async () => {
    try {
      const res = await api.get("/produk");
      if (res.data.data) {
        setProduk(res.data.data);
      } else if (Array.isArray(res.data)) {
        setProduk(res.data);
      }
    } catch (err) {
      console.error("Error fetch produk:", err);
    }
  };
  const navigate = useNavigate();
  useEffect(() => {
    fetchProduk();
  }, []);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = produk.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(produk.length / itemsPerPage);

  // Pagination functions
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Reset to page 1 when produk data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [produk]);
  return (
    <>
      <Header />
      <hr />
      <main>
        <section className="section-produk bg-light py-5 mt-5">
          <div className="container">
            <div className="section-header text-center mb-5">
              <span className="section-badge">Produk Unggulan</span>
              <h2 className="section-title">Produk Desa Majannang</h2>
              <p className="section-description">
                Produk-produk unggulan warga desa Majannang
              </p>
            </div>

            {/* Pagination Controls */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="pagination-info">
                Menampilkan {Math.min(currentItems.length, itemsPerPage)} dari{" "}
                {produk.length} produk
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

            <div className="row">
              {currentItems.length > 0 ? (
                currentItems.map((item) => (
                  <div
                    key={item.id}
                    className="col-lg-4 col-md-6 mb-4"
                    onClick={() => navigate(`/produk/${item.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card product-card shadow border-0 h-100">
                      <div className="card-img-top position-relative">
                        <img
                          src={
                            item.gambar
                              ? `http://localhost:8000/storage/${item.gambar}`
                              : "https://via.placeholder.com/400x300?text=Produk+Desa"
                          }
                          alt={item.nama_produk}
                          className="w-100 product-image"
                          style={{
                            objectFit: "cover",
                            height: "220px",
                            transition: "transform 0.3s ease",
                          }}
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/400x300?text=Gambar+Tidak+Tersedia";
                          }}
                        />
                      </div>

                      <div className="card-body p-4 d-flex flex-column">
                        <div className="mb-1">
                          <h5 className="product-title">{item.nama_produk}</h5>
                          <p className="product-price text-success fw-bold mb-2">
                            Rp {Number(item.harga).toLocaleString("id-ID")}
                          </p>
                          <p className="product-description text-muted small">
                            {item.deskripsi && item.deskripsi.length > 100
                              ? `${item.deskripsi.substring(0, 100)}...`
                              : item.deskripsi || "Tidak ada deskripsi"}
                          </p>
                        </div>

                        <div className="mt-auto">
                          <a
                            href={`https://wa.me/${
                              item.no_wa || "6281234567890"
                            }?text=${encodeURIComponent(
                              `Halo, saya tertarik dengan produk:\n\n` +
                                `📦 *${item.nama_produk}*\n` +
                                `💵 Harga: Rp ${Number(
                                  item.harga
                                ).toLocaleString("id-ID")}\n` +
                                `📝 ${
                                  item.deskripsi || "Produk unggulan desa"
                                }\n\n` +
                                `Apakah produk ini masih tersedia?`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-success w-100 whatsapp-btn"
                          >
                            <i className="fab fa-whatsapp me-2"></i>
                            Pesan via WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                // Placeholder jika belum ada produk
                <>
                  {[...Array(6)].map((_, index) => (
                    <div key={index} className="col-lg-4 col-md-6 mb-4">
                      <div className="card product-card shadow border-0 h-100">
                        <div className="card-img-top placeholder-gambar">
                          <div className="placeholder-content">
                            <i className="fas fa-box-open fa-3x text-muted"></i>
                            <p className="mt-2 text-muted">
                              {index === 0 && "Belum ada produk"}
                              {index === 1 && "Produk Lokal"}
                              {index === 2 && "Kerajinan Tangan"}
                              {index > 2 && "Segera Hadir"}
                            </p>
                          </div>
                        </div>
                        <div className="card-body p-4 text-center">
                          <h5 className="text-muted">
                            {index === 0 && "Produk akan segera hadir"}
                            {index > 0 && "Coming Soon"}
                          </h5>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Pagination Bottom */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center align-items-center mt-5">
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

                    {/* Page Numbers */}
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
      </main>

      <Footer />
    </>
  );
};

export default Market;
