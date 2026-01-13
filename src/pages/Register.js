import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './Register.css';
import api from "../components/api";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister =async (e) => {
    e.preventDefault();
    // You can send `form` to your API here
    const response = await api.post("/register", form);
    console.log(response.data);

    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="form-card">
        <h2 className="form-title">Create Account</h2>
        <p className="form-sub">Join us and start shopping</p>

        <form onSubmit={handleRegister} className="register-form">
          <div className="form-field">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Name"
            />
          </div>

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

          <button type="submit" className="btn primary">Register</button>
        </form>

        <p className="form-note">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
