import { useState, useEffect } from "react";
import api from "../../api/axios";
import Header from "../common/Header";
import Footer from "../common/Footer";
import BeritaNirannuang from "../common/BeritaNirannuang";
import EmptyImg from "../../assets/images/GowaEmpty.jpeg";
import MemberImg from "../../assets/images/member1.jpg";
import { Link } from "react-router-dom";

const Nirannuang = () => {
  const [beritas, setBeritas] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(3);

  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const role = storedUser?.user?.role;
  console.log("ROLE LOGIN SAAT INI:", role);

  const fetchBeritas = async () => {
    try {
      const res = await api.get(`/berita?role=admin_karang_taruna`);
      setBeritas(res.data);
    } catch (err) {
      console.error("Error fetch berita:", err);
    }
  };

  useEffect(() => {
    fetchBeritas();
  }, []);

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
      <section className="hero-nirannuang">
        <div className="hero d-flex align-items-center">
          <div className="container">
            <div className="text-left">
              <span>Karang Taruna Desa</span>
              <h1>Nirannuang</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="section-8 py-5">
        <div className="container py-5">
          <div className="row">
            <div className="col-md-6">
              <img src={EmptyImg} className="w-100" />
            </div>
            <div className="col-md-6">
              <span>Visi & Misi Desa</span>
              <h2> VISI </h2>
              <h4>
                MEMBANGUN DESA MAJANNANG DARI PESISIR DALAM BINGKAI PEMBANGUNAN,
                MENUJU DESA BERADAT YANG BERMARTABAT,TRANSPARAN, SEJAHTERA, AMAN
                DAN DAMAI, DAN MENJUNJUNG TINGGI NILAI-NILAI RELIJI”
              </h4>
            </div>
          </div>
        </div>
      </section>

      <section className="section-9 bg-light py-5 mt-5">
        <div className="container">
          <div className="section-header text-center">
            <h2>SOTK</h2>
            <span>Struktur Organisasi dan Tata Kerja Desa</span>
          </div>
          <div className="row pt-3">
            <div className="col-md-6 col-lg-3 mb-3">
              <div className="card shadow border-0">
                <div className="card-img-top">
                  <img src={MemberImg} alt="" className="w-100" />
                </div>
                <div className="card-body p-4">
                  <div className="card-title pb-0 mb-0">Minal Aidin</div>
                  <div className="card-sub-title mb-2">Kepala Desa</div>
                  <a href="#"></a>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-3">
              <div className="card shadow border-0">
                <div className="card-img-top">
                  <img src={MemberImg} alt="" className="w-100" />
                </div>
                <div className="card-body p-4">
                  <div className="card-title pb-0 mb-0">Minal Aidin</div>
                  <div className="card-sub-title mb-2">Kepala Desa</div>
                  <a href="#"></a>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-3">
              <div className="card shadow border-0">
                <div className="card-img-top">
                  <img src={MemberImg} alt="" className="w-100" />
                </div>

                <div className="card-body p-4">
                  <div className="card-title pb-0 mb-0">Minal Aidin</div>
                  <div className="card-sub-title mb-2">Kepala Desa</div>
                  <a href="#"></a>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-3">
              <div className="card shadow border-0">
                <div className="card-img-top">
                  <img src={MemberImg} alt="" className="w-100" />
                </div>
                <div className="card-body p-4">
                  <div className="card-title pb-0 mb-0">Minal Aidin</div>
                  <div className="card-sub-title mb-2">Kepala Desa</div>
                  <a href="#"></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-3 bg-light py-5">
        <div className="container-fluid py-5">
          <div className="section-header text-center">
            <span>Berita</span>
            <h2>Discover our diverse range of Projects</h2>
            <p>
              Jelajahi keindahan dan kehidupan sehari-hari di desa kami melalui
              koleksi foto-foto ini. Dari pemandangan alam hingga tradisi
              budaya, semuanya ada di sini.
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
          <div className="row g-4">
            {beritas.length > 0 ? (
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
                      <div
                        className="service-title d-flex justify-content-between align-items-start"
                        style={{ position: "relative" }}
                      >
                        <h3 className="mb-0">{b.judul}</h3>
                      </div>
                      <small className="text-miute">{b.tanggal}</small>
                      <div className="service-content mt-2 small">
                        <p>
                          {b.deskripsi.length > 100
                            ? b.deskripsi.slice(0, 100) + "..."
                            : b.deskripsi}
                        </p>
                      </div>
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

export default Nirannuang;
