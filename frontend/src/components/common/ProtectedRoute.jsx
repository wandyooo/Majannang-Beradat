import React, { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const userData = sessionStorage.getItem("user");
  const expireTime = sessionStorage.getItem("expireTime");
  const now = new Date().getTime();
  let user = null;

  try {
    user = userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Gagal parsing data user:", error);
  }

  // 🔁 Fungsi untuk memperbarui waktu sesi
  const refreshSession = () => {
    const newExpireTime = new Date().getTime() + 1 * 60 * 1000; // 1 menit (uji coba)
    sessionStorage.setItem("expireTime", newExpireTime);
  }

  useEffect(() => {
    // Jika belum login
    if (!user) {
      navigate("/login");
      return;
    }

    // Jika sesi sudah kadaluarsa
    if (expireTime && now > expireTime) {
      sessionStorage.clear();
      alert("Sesi Anda telah berakhir. Silakan login kembali.");
      navigate("/login");
      return;
    }

    // Kalau masih aktif, perbarui waktu expire (auto-refresh sesi)
    refreshSession();
  }, [navigate, user, expireTime, now]);

  console.log("ProtectedRoute checked:", user);

  // Jika belum login
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Jika role tidak sesuai
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (location.pathname !== "/") {
      return <Navigate to="/" replace />;
    }
  }

  // Kalau semua OK
  return children;
};

export default ProtectedRoute;
