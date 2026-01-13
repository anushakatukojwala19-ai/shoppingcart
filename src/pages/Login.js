import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './Register.css';
import api from "../components/api";
const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("/login", form);

    console.log(response.data);

    // Save JWT
    localStorage.setItem("token", response.data.token);

    // Save role (important for admin/user)
    localStorage.setItem("role", response.data.role);
    localStorage.setItem("user", JSON.stringify(response.data.user)); 

    // Redirect after login
    navigate("/products");
  } catch (err) {
    console.error("Login error:", err.response?.data || err.message);
  }
};


  return (
    <div className="register-page">
      <div className="form-card">
        <h2 className="form-title">Welcome back</h2>
        <p className="form-sub">Sign in to continue</p>

        <form onSubmit={handleLogin} className="register-form">
          <div className="form-field">
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Email"
            />
          </div>

          <div className="form-field">
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Password"
            />
          </div>

          <button className="btn primary" type="submit">Login</button>
        </form>

        <p className="form-note">
          New user? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
