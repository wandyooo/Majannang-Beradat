import React, { useState } from "react";
import api from "../../api/axios";
import "../../assets/css/login.css";
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Ambil CSRF token dari Laravel Sanctum
      await api.get("/sanctum/csrf-cookie");

      // Lakukan login
      const response = await api.post("/login", form);

      const user = response.data.user;

      // Simpan data user di localStorage
      sessionStorage.setItem("user", JSON.stringify(user));

      alert("Login berhasil!");

      // Redirect sesuai role
      const role = response.data.user.role;
      if (role === "admin_desa") {
        window.location.href = "/admin-home";
      } else if (role === "admin_karang_taruna") {
        window.location.href = "/admin-karangtaruna";
      } else {
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setError("Login gagal! Cek email dan password Anda.");
      alert("Login gagal!");
    }
  };
  return (
    <main>
      <div className="wrapper">
        <div className="wrap">
          <form onSubmit={handleSubmit}>
            <h1>Login Desa Majannang</h1>
            <div className="input-box">
              <input
                type="email"
                name="email"
                placeholder="Masukkan email Anda"
                value={form.email}
                onChange={handleChange}
                required
              />
              <FaUser className="icon" />
            </div>

            <div className="input-box">
              <input
                type="password"
                name="password"
                placeholder="Masukkan password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <FaLock className="icon" />
            </div>

            <button type="submit" className="btn-login w-100">
              Masuk
            </button>
          </form>
        </div>
      </div>

      {error && <p className="text-danger mt-3 text-center">{error}</p>}
    </main>
  );
}

export default Login;
