import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/frontend/Home";
import About from "./components/frontend/About.Jsx";
import "./assets/css/style.scss";
import ContactUs from "./components/frontend/ContactUs";
import Login from "./components/frontend/Login";
import Register from "./components/frontend/Register";
import TabelBerita from "./components/common/TabelBerita";
import TabelPenduduk from "./components/common/TabelPenduduk";
import AdminHome from "./components/frontend/AdminHome";
import TabelProduk from "./components/common/TabelProduk";
import DetailProduk from "./components/frontend/DetailProduk";
import Market from "./components/frontend/Market";
import Infografis from "./components/frontend/Infografis";
import Nirannuang from "./components/frontend/Nirannuang";
import DetailBerita from "./components/frontend/DetailBerita";
import DeskripsiBerita from "./components/frontend/DeskripsiBerita";
import AdminKarangtaruna from "./components/frontend/AdminKarangtaruna";
import TabelArtikel from "./components/common/TabelArtikel";
import TabelBeritaNirannuang from "./components/common/TabelBeritaNirannuang";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/berita" element={<DetailBerita />} />
          <Route path="/tabel-berita" element={<TabelBerita />} />
          <Route
            path="/berita-nirannuang"
            element={<TabelBeritaNirannuang />}
          />
          <Route path="//berita/:id_berita" element={<DeskripsiBerita />} />
          <Route path="/market" element={<Market />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/tabel-penduduk" element={<TabelPenduduk />} />
          <Route
            path="/admin-home"
            element={
              <ProtectedRoute>
                <AdminHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin-karangtaruna"
            element={
              <ProtectedRoute allowedRole="admin_karang_taruna">
                <AdminKarangtaruna />
              </ProtectedRoute>
            }
          />
          <Route path="/produk" element={<TabelProduk />} />
          <Route path="/artikel" element={<TabelArtikel />} />
          <Route path="/produk/:id" element={<DetailProduk />} />
          <Route path="/infografis" element={<Infografis />} />
          <Route path="/nirannuang" element={<Nirannuang />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
