import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { login } from "../store/reducer/authSlice";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const registeredUser = useSelector((state: RootState) => state.auth.registeredUser);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (registeredUser) {
      setEmail(registeredUser.email);
      setPassword(registeredUser.password);
    }
  }, [registeredUser]);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Vui lòng nhập email và mật khẩu!");
      return;
    }
    if (registeredUser && registeredUser.email === email && registeredUser.password === password) {
      dispatch(login({ email, password }));
      alert(`Đăng nhập thành công với email: ${email}`);
    } else {
      alert("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 20, width: 300, margin: "20px auto", textAlign: "center" }}>
      <h2>Đăng nhập</h2>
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
        onClick={handleLogin}
        style={{ width: "100%", padding: 10, background: "dodgerblue", color: "#fff", border: "none", cursor: "pointer" }}
      >
        Đăng nhập
      </button>
    </div>
  );
}
