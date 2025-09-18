import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { register } from "../store/reducer/authSlice";
import type { AppDispatch } from "../store/store";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    dispatch(register({ email, password }));
    navigate("/login");
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 20, width: 300, margin: "20px auto", textAlign: "center" }}>
      <h2>Đăng ký</h2>
      <input
        type="email"
        placeholder="Nhập email..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: 10, margin: "10px 0" }}
      />
      <input
        type="password"
        placeholder="Nhập mật khẩu..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: 10, margin: "10px 0" }}
      />
      <button
        onClick={handleRegister}
        style={{ width: "100%", padding: 10, background: "dodgerblue", color: "#fff", border: "none", cursor: "pointer" }}
      >
        Đăng ký
      </button>
    </div>
  );
}
