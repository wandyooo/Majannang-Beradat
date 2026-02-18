import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import Header from "../common/Header";
import Footer from "../common/Footer";

const DetailProduk = () => {
  const { id } = useParams();
  const [produk, setProduk] = useState(null);

  useEffect(() => {
    const fetchProduk = async () => {
      try {
        const res = await api.get(`/produk/${id}`);
        setProduk(res.data);
      } catch (err) {
        console.error("Gagal memuat detail produk:", err);
      }
    };
    fetchProduk();
  }, [id]);

  if (!produk) {
    return (
      <>
        <Header />
        <div className="text-center mt-5 mb-5">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-3">Memuat detail produk...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container py-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="card shadow border-0 p-4">
              <div className="row g-4 align-items-center">
                <div className="col-md-5 text-center">
                  <img
                    src={
                      produk.gambar
                        ? `http://localhost:8000/storage/${produk.gambar}`
                        : "https://via.placeholder.com/800x400?text=Gambar+Tidak+Tersedia"
                    }
                    alt={produk.nama_produk}
                    className="img-fluid rounded"
                    style={{
                      maxHeight: "400px",
                      objectFit: "cover",
                      width: "100%",
                    }}
                  />
                </div>

                <div className="col-md-7">
                  <h3 className="fw-bold mb-2">{produk.nama_produk}</h3>
                  <h4 className="text-success fw-bold mb-3">
                    Rp {Number(produk.harga).toLocaleString("id-ID")}
                  </h4>
                  <p className="text-muted mb-4">{produk.deskripsi}</p>

                  <a
                    href={`https://wa.me/${
                      produk.no_wa || "6281234567890"
                    }?text=${encodeURIComponent(
                      `Halo, saya tertarik dengan produk:\n\n` +
                        `📦 *${produk.nama_produk}*\n` +
                        `💵 Harga: Rp ${Number(
                          produk.harga
                        ).toLocaleString("id-ID")}\n` +
                        `📝 ${
                          produk.deskripsi || "Produk unggulan desa"
                        }\n\nApakah produk ini masih tersedia?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success btn-lg"
                  >
                    <i className="fab fa-whatsapp me-2"></i>
                    Pesan Via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DetailProduk;
