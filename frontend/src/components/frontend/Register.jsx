import React, { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import '../../assets/css/register.css';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {

      await api.get("/sanctum/csrf-cookie");

      const res = await api.post("/register", formData);

      console.log("✅ Register success:", res.data);
      alert("Registrasi berhasil!");

      navigate("/");
    } catch (err) {
      console.error("❌ Error register:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Gagal register.");
    }
  };

  return (
    <div className="register-page">
      <div className="register-box shadow-lg">
        <h2 className="text-center mb-4">Daftar Akun</h2>

        {error && <p className="text-danger text-center">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Nama Lengkap</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Masukkan nama lengkap"
              onChange={handleChange}
              value={formData.name}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Masukkan email"
              onChange={handleChange}
              value={formData.email}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Masukkan password"
              onChange={handleChange}
              value={formData.password}
              required
            />
          </div>

          <div className="form-group mb-4">
            <label>Konfirmasi Password</label>
            <input
              type="password"
              name="password_confirmation"
              className="form-control"
              placeholder="Ulangi password"
              onChange={handleChange}
              value={formData.password_confirmation}
              required
            />
          </div>

          <button type="submit" className="btn-register w-100">
            Daftar
          </button>
        </form>

        <p className="text-center mt-4 small">
          Sudah punya akun? <a href="/login">Login di sini</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
