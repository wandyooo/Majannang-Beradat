import { useState, useEffect } from "react";
import api from "../../api/axios";
import Header from "../common/Header";
import Footer from "../common/Footer";
import ServiceImg from "../../assets/images/cons1.jpeg";
import Const2Img from "../../assets/images/cons2.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import AvatarImg from "../../assets/images/author-2.jpg";
import { Pagination } from "swiper/modules";
import About from "../common/About";
import Maps from "../common/Maps";

const Home = () => {
  const [beritas, setBeritas] = useState([]);
  const [produk, setProduk] = useState([]);
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  const fetchBeritas = async () => {
    try {
      const res = await api.get("/berita?role=admin_desa");
      setBeritas(res.data);
    } catch (err) {
      console.error("Error fetch berita:", err);
    }
  };
  const fetchProduk = async () => {
    try {
      const res = await api.get("/produk");
      // Sesuaikan dengan struktur response API Anda
      if (res.data.data) {
        setProduk(res.data.data);
      } else if (Array.isArray(res.data)) {
        setProduk(res.data);
      }
    } catch (err) {
      console.error("Error fetch produk:", err);
    }
  };
  const fetchPenduduk = async () => {
    try {
      const res = await api.get("/penduduk");
      if (res.data.length > 0) {
        setData(res.data[res.data.length - 1]);
      }
    } catch (error) {
      console.error("Gagal memuat data penduduk:", error);
    }
  };
  useEffect(() => {
    fetchBeritas();
    fetchPenduduk();
    fetchProduk();
  }, []);
  return (
    <>
      <Header />
      <main>
        {/* {HERO SECTION} */}
        <section className="section-1">
          <div className="hero d-flex align-items-center">
            <div className="container-fluid">
              <div className="text-center">
                <span>Selamat Datang di Majannang Beradat !</span>
                <h1>
                  Nikmati kedamaian desa kami, <br />
                  Desa yang asri nan indah.{" "}
                </h1>

                <p>
                  Sistem Informasi Desa Majannang , Kecamatan Parigi, <br />
                  Kabupaten Gowa, Provinsi Sulawesi Selatan, Indonesia.
                </p>
                <div className="mt-4">
                  <a className="btn btn-primary large">Hubungi Kami</a>
                  <a className="btn btn-secondary ms-2 large">View Projects</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* {ABOUT US SECTION} */}
        <About />
        {/* LOCATION */}
        <Maps />
        {/* {OUR SERVICES} */}

        <section className="section-3 bg-light py-5">
          <div className="container-fluid py-5">
            <div className="section-header text-center">
              <span>GALERI</span>
              <h2>Galeri Wisata Desa Majannang</h2>
              <p>
                Jelajahi keindahan dan kehidupan sehari-hari di desa kami
                melalui koleksi foto-foto ini. Dari pemandangan alam hingga
                tradisi budaya, semuanya ada di sini.
              </p>
            </div>
            <div className="row pt-4">
              <div className="col-md-3 col-lg-3">
                <div className="item">
                  <div className="service-image">
                    <img src={ServiceImg} alt="" className="w-100" />
                  </div>
                  <div className="service-body">
                    <div className="service-title">
                      <h3>Bukit Kasepekang</h3>
                    </div>
                    <div className="service-content">
                      <p>
                        Pusat Aktivitas event/acara di bukit desa dengan spot
                        perkemahan dan view pemandangan yang asri
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-lg-3">
                <div className="item">
                  <div className="service-image">
                    <img src={Const2Img} alt="" className="w-100" />
                  </div>
                  <div className="service-body">
                    <div className="service-title">
                      <h3>Jembatan Merah</h3>
                    </div>
                    <div className="service-content">
                      <p>
                        Tempat rekreasi dengan view sungai dengan spot foto yang
                        estetik.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-lg-3">
                <div className="item">
                  <div className="service-image">
                    <img src={ServiceImg} alt="" className="w-100" />
                  </div>
                  <div className="service-body">
                    <div className="service-title">
                      <h3>Bukit Kasepekang</h3>
                    </div>
                    <div className="service-content">
                      <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing
                        elit. Voluptates neque error explicabo sunt optio
                        architecto placeat possimus dolores ipsam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-3 col-lg-3">
                <div className="item">
                  <div className="service-image">
                    <img src={ServiceImg} alt="" className="w-100" />
                  </div>
                  <div className="service-body">
                    <div className="service-title">
                      <h3>Bukit Kasepekang</h3>
                    </div>
                    <div className="service-content">
                      <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing
                        elit. Voluptates neque error explicabo sunt optio
                        architecto placeat possimus dolores ipsam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-5">
          <div className="max-w-4xl mx-auto px-6">
            {/* Judul Section */}
            <div className="text-center">
              <h2>Administrasi Penduduk</h2>
              <p className="description">
                Sistem digital yang berfungsi mempermudah pengelolaan data dan
                informasi terkait dengan kependudukan dan pendayagunaannya untuk
                pelayanan publik yang efektif dan efisien.
              </p>
            </div>

            {/* Konten Grid */}
            {data ? (
              <div>
                {/* Baris 1: Statistik Utama */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">
                      {data.jumlah_penduduk.toLocaleString("id-ID")}
                    </div>
                    <div className="stat-label">Penduduk</div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-number">
                      {data.kepala_keluarga.toLocaleString("id-ID")}
                    </div>
                    <div className="stat-label">Kepala Keluarga</div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-number">
                      {data.penduduk_sementara.toLocaleString("id-ID")}
                    </div>
                    <div className="stat-label">Penduduk Sementara</div>
                  </div>
                </div>

                {/* Baris 2: Detail Penduduk */}
                <div className="population-details">
                  <div className="detail-row">
                    <span className="detail-label">Laki-Laki</span>
                    <span className="detail-number">
                      {data.laki_laki.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Perempuan</span>
                    <span className="detail-number">
                      {data.perempuan.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Mutasi Penduduk</span>
                    <span className="detail-number">
                      {data.mutasi_penduduk.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Memuat data penduduk...</p>
              </div>
            )}
          </div>
        </section>
        {/* {BERITA} */}

        <section className="section-3 bg-light py-5">
          <div className="container-fluid py-5">
            <div className="section-header text-center">
              <span>Berita</span>
              <h2>Discover our diverse range of Projects</h2>
              <p>
                Jelajahi keindahan dan kehidupan sehari-hari di desa kami
                melalui koleksi foto-foto ini. Dari pemandangan alam hingga
                tradisi budaya, semuanya ada di sini.
              </p>
            </div>
            <div className="row g-4">
              {beritas.length > 0 ? (
                beritas.slice(0, 6).map((b) => (
                  <div className="col-md-4 mb-14" key={b.id}>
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
                        <small className="text">{b.tanggal}</small>
                        <div className="service-content mt-2">
                          <p>
                            {b.deskripsi.length > 100
                              ? b.deskripsi.slice(0, 100) + "..."
                              : b.deskripsi}
                          </p>
                        </div>
                        <Link
                          to={`/berita/${b.id_berita}`}
                          className="btn btn-primary small"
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
          <div className="text-center m-5">
            <a href="/berita" className="margin-right-60">
              Lihat Semua Berita
            </a>
          </div>
          </div>

        </section>

        <section className="section-5 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Testimonials</span>
              <h2>What Are People Saying About Us</h2>
              <p>
                Jelajahi keindahan dan kehidupan sehari-hari di desa kami
                melalui koleksi foto-foto ini. Dari pemandangan alam hingga
                tradisi budaya, semuanya ada di sini.
              </p>
            </div>
            <Swiper
              modules={[Pagination]}
              spaceBetween={50}
              slidesPerView={3}
              pagination={{ clickable: true }}

            // onSlideChange={() => console.log('slide change')}
            // onSwiper={(swiper) => console.log(swiper)}
            >
              <SwiperSlide>
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <div className="rating">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        className="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        className="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        className="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        className="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        className="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className="content pt-4 pb-3">
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Cupiditate, architecto placeat. Veniam et ad quo
                        inventore. Voluptate et fuga modi! Aliquid et magnam eum
                        fugiat quos asperiores veniam facilis nisi!
                      </p>
                    </div>
                    <hr />
                    <div className="d-flex meta">
                      <div>
                        <img src={AvatarImg} alt="" width={50} />
                      </div>
                      <div className="ps-3">
                        <div className="name">John Doe</div>
                        <div>CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <div className="rating">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className="content pt-4 pb-3">
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Cupiditate, architecto placeat. Veniam et ad quo
                        inventore. Voluptate et fuga modi! Aliquid et magnam eum
                        fugiat quos asperiores veniam facilis nisi!
                      </p>
                    </div>
                    <hr />
                    <div className="d-flex meta">
                      <div>
                        <img src={AvatarImg} alt="" width={50} />
                      </div>
                      <div className="ps-3">
                        <div className="name">John Doe</div>
                        <div>CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <div className="rating">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className="content pt-4 pb-3">
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Cupiditate, architecto placeat. Veniam et ad quo
                        inventore. Voluptate et fuga modi! Aliquid et magnam eum
                        fugiat quos asperiores veniam facilis nisi!
                      </p>
                    </div>
                    <hr />
                    <div className="d-flex meta">
                      <div>
                        <img src={AvatarImg} alt="" width={50} />
                      </div>
                      <div className="ps-3">
                        <div className="name">John Doe</div>
                        <div>CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <div className="rating">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className="content pt-4 pb-3">
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Cupiditate, architecto placeat. Veniam et ad quo
                        inventore. Voluptate et fuga modi! Aliquid et magnam eum
                        fugiat quos asperiores veniam facilis nisi!
                      </p>
                    </div>
                    <hr />
                    <div className="d-flex meta">
                      <div>
                        <img src={AvatarImg} alt="" width={50} />
                      </div>
                      <div className="ps-3">
                        <div className="name">John Doe</div>
                        <div>CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <div className="rating">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="bi bi-star-fill"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className="content pt-4 pb-3">
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Cupiditate, architecto placeat. Veniam et ad quo
                        inventore. Voluptate et fuga modi! Aliquid et magnam eum
                        fugiat quos asperiores veniam facilis nisi!
                      </p>
                    </div>
                    <hr />
                    <div className="d-flex meta">
                      <div>
                        <img src={AvatarImg} alt="" width={50} />
                      </div>
                      <div className="ps-3">
                        <div className="name">John Doe</div>
                        <div>CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </section>

        <section className="section-produk bg-light py-5">
          <div className="container">
            <div className="section-header text-center mb-5">
              <span className="section-badge">Produk Unggulan</span>
              <h2 className="section-title">Produk Desa Majannang</h2>
              <p className="section-description">
                Produk-produk unggulan warga desa Majannang
              </p>
            </div>

            <div className="row">
              {produk.length > 0 ? (
                produk.slice(0, 3).map(
                  (
                    item // Menampilkan maksimal 3 produk
                  ) => (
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
                          />
                        </div>

                        <div className="card-body p-4 d-flex flex-column">
                          <div className="mb-1">
                            <h5 className="product-title ">
                              {item.nama_produk}
                            </h5>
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
                              href={`https://wa.me/${item.no_wa || "6281234567890"
                                }?text=${encodeURIComponent(
                                  `Halo, saya tertarik dengan produk:\n\n` +
                                  `📦 *${item.nama_produk}*\n` +
                                  `💵 Harga: Rp ${Number(
                                    item.harga
                                  ).toLocaleString("id-ID")}\n` +
                                  `📝 ${item.deskripsi || "Produk unggulan desa"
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
                  )
                )
              ) : (
                // Placeholder jika belum ada produk
                <>
                  <div className="col-lg-4 col-md-6 mb-4">
                    <div className="card product-card shadow border-0 h-100">
                      <div className="card-img-top placeholder-gambar">
                        <div className="placeholder-content">
                          <i className="fas fa-box-open fa-3x text-muted"></i>
                          <p className="mt-2 text-muted">Belum ada produk</p>
                        </div>
                      </div>
                      <div className="card-body p-4 text-center">
                        <h5 className="text-muted">Produk akan segera hadir</h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 col-md-6 mb-4">
                    <div className="card product-card shadow border-0 h-100">
                      <div className="card-img-top placeholder-gambar">
                        <div className="placeholder-content">
                          <i className="fas fa-seedling fa-3x text-muted"></i>
                          <p className="mt-2 text-muted">Produk Lokal</p>
                        </div>
                      </div>
                      <div className="card-body p-4 text-center">
                        <h5 className="text-muted">Segera hadir</h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 col-md-6 mb-4">
                    <div className="card product-card shadow border-0 h-100">
                      <div className="card-img-top placeholder-gambar">
                        <div className="placeholder-content">
                          <i className="fas fa-hands-helping fa-3x text-muted"></i>
                          <p className="mt-2 text-muted">Kerajinan Tangan</p>
                        </div>
                      </div>
                      <div className="card-body p-4 text-center">
                        <h5 className="text-muted">Coming Soon</h5>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Tombol lihat semua produk */}
            <div className="text-center mt-4">
              <a href="/Market" className="btn btn-outline-primary btn-lg">
                Lihat Semua Produk <i className="fas fa-arrow-right ms-2"></i>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;
