import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import "../../assets/css/DashboardAdminDesa.css";
import TabelBerita from "../common/TabelBerita";
import TabelPenduduk from "../common/TabelPenduduk";
import TabelProduk from "../common/TabelProduk";

const AdminHome = () => {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [data, setData] = useState(null);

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
    fetchPenduduk();
  }, []);

  // Data galeri contoh
  const galeriData = [
    {
      id: 1,
      judul: "Kegiatan Desa",
      gambar: "https://via.placeholder.com/300x200?text=Kegiatan+Desa",
    },
    {
      id: 2,
      judul: "Infrastruktur",
      gambar: "https://via.placeholder.com/300x200?text=Infrastruktur",
    },
    {
      id: 3,
      judul: "Acara Adat",
      gambar: "https://via.placeholder.com/300x200?text=Acara+Adat",
    },
  ];

  // Render konten berdasarkan menu aktif
  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return (
          <div className="dashboard-content">
            <div className="row">
              <div className="col-md-12">
                <div className="card mb-4">
                  <div className="card-header">
                    <h3>Dashboard Admin Desa</h3>
                  </div>
                  {data ? (
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-4">
                          <div className="stat-card">
                            <div className="stat-value">
                              {data.jumlah_penduduk.toLocaleString("id-ID")}
                            </div>
                            <div className="stat-label">Penduduk</div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="stat-card">
                            <div className="stat-value">
                              {data.kepala_keluarga.toLocaleString("id-ID")}
                            </div>
                            <div className="stat-label">Kepala Keluarga</div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="stat-card">
                            <div className="stat-value">
                              {data.penduduk_sementara.toLocaleString("id-ID")}
                            </div>
                            <div className="stat-label">Penduduk Sementara</div>
                          </div>
                        </div>
                      </div>

                      <div className="population-details mt-4">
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
                        <div className="detail-row highlight">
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
              </div>
            </div>
          </div>
        );

      case "Berita":
        return <TabelBerita />;

      case "Data Statistik":
        return <TabelPenduduk />;

      case "Galeri":
        return (
          <div className="galeri-content">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h3>Galeri Desa</h3>
                <button className="btn btn-primary">
                  <i className="fas fa-plus me-2"></i>Tambah Foto
                </button>
              </div>
              <div className="card-body">
                <div className="row">
                  {galeriData.map((item) => (
                    <div key={item.id} className="col-md-4 mb-4">
                      <div className="card">
                        <img
                          src={item.gambar}
                          className="card-img-top"
                          alt={item.judul}
                        />
                        <div className="card-body">
                          <h5 className="card-title">{item.judul}</h5>
                          <div className="text-end">
                            <button className="btn btn-sm btn-danger">
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "Produk":
        return <TabelProduk />;

      case "Home":
        return (
          <div className="login-content">
            <div className="card">
              <div className="card-header">
                <h3>Home</h3>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Halaman tidak ditemukan</div>;
    }
  };

  return (
    <div className="dashboard-admin">
      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h3>Admin Desa</h3>
          <button
            className="sidebar-toggle"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <i className={`fas fa-${isSidebarOpen ? "times" : "bars"}`}></i>
          </button>
        </div>

        <ul className="sidebar-menu">
          {["Dashboard", "Berita", "Data Statistik", "Galeri", "Produk"].map(
            (menu) => (
              <li key={menu} className={activeMenu === menu ? "active" : ""}>
                <button onClick={() => setActiveMenu(menu)}>
                  <i className={`fas fa-${getMenuIcon(menu)} me-2`}></i>
                  {isSidebarOpen && menu}
                </button>
              </li>
            )
          )}
        </ul>
      </div>

      {/* Main Content */}
      <div
        className={`main-content ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="content-header">
          <h1>{activeMenu}</h1>
          <div className="user-info">
            <a href="/">Home</a>
            <div className="user-avatar">
              <i className="fas fa-user"></i>
            </div>
          </div>
        </div>

        <div className="content-body">{renderContent()}</div>
      </div>
    </div>
  );
};

// Helper function untuk mendapatkan ikon menu
const getMenuIcon = (menu) => {
  switch (menu) {
    case "Dashboard":
      return "tachometer-alt";
    case "Berita":
      return "newspaper";
    case "Data Statistik":
      return "chart-bar";
    case "Galeri":
      return "images";
    case "Produk":
      return "box";

    default:
      return "circle";
  }
};

export default AdminHome;
