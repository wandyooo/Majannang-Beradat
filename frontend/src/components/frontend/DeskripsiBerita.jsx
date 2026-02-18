import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Header from "../common/Header";
import Footer from "../common/Footer";

const DeskripsiBerita = () => {
  const [berita, setBerita] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id_berita } = useParams();
  const navigate = useNavigate();

  const fetchBerita = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/berita/${id_berita}`);
      setBerita(res.data);
    } catch (err) {
      console.error("Error fetch berita detail:", err);
      navigate("/berita");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id_berita) {
      fetchBerita();
    }
  }, [id_berita]);

  if (loading) {
    return (
      <>
        <Header />
        <div className="container text-center py-5 mt-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Memuat...</span>
          </div>
          <p className="mt-2">Memuat berita...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!berita) {
    return (
      <>
        <Header />
        <div className="container text-center py-5 mt-5">
          <h3>Berita tidak ditemukan</h3>
          <Link to="/berita" className="btn btn-primary">
            Kembali ke Berita
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <section
        className="hero-section text-white py-4 mt-5"
        style={{
          backgroundColor: "#28a745", // Hijau Bootstrap
          background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)", // Gradient hijau
        }}
      >
        <div className="container mt-5">
          <div className="row">
            <div className="col-12">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/" className="text-white">
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item">
                    <Link to="/berita" className="text-white">
                      Berita
                    </Link>
                  </li>
                  <li className="breadcrumb-item active text-white">
                    {berita.judul}
                  </li>
                </ol>
              </nav>
              <h1 className="display-6 fw-bold">{berita.judul}</h1>
              <div className="d-flex flex-wrap gap-3 mt-2">
                <span className="text-white-50">
                  <i className="bi bi-calendar3 me-1"></i>
                  {berita.tanggal}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {berita.gambar && (
                <div className="text-center mb-4">
                  <img
                    src={`http://localhost:8000/storage/${berita.gambar}`}
                    alt={berita.gambar}
                    className="img-fluid rounded shadow"
                    style={{ 
                        width:"1076px",
                        maxHeight: "500px", 
                        objectFit: "cover",
                     }}
                  />
                </div>
              )}

              <div className="content-body bg-white p-4 rounded shadow-sm">
                <div className="berita-content">
                  {berita.deskripsi &&
                    berita.deskripsi.split("\n").map(
                      (paragraph, index) =>
                        paragraph.trim() && (
                          <p
                            key={index}
                            className="mb-4"
                            style={{ lineHeight: "1.8", textAlign: "justify" }}
                          >
                            {paragraph}
                          </p>
                        )
                    )}
                </div>

                <div className="mt-5 pt-4 border-top">
                  <Link to="/berita" className="btn btn-outline-secondary">
                    <i className="bi bi-arrow-left me-2"></i>
                    Kembali ke Daftar Berita
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DeskripsiBerita;
