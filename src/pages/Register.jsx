import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../App.css";

const API =
  "https://business-dashboard-backend-ix95.onrender.com";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const register = async () => {
    try {
      if (
        !form.name ||
        !form.email ||
        !form.password
      ) {
        return toast.warning("Fill all fields");
      }

      setLoading(true);

      const res = await axios.post(
        `${API}/auth/register`,
        form
      );

      console.log(res.data);

      toast.success("Registration successful");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      console.log("REGISTER ERROR:", err);

      toast.error(
        err.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button
          onClick={register}
          disabled={loading}
        >
          {loading
            ? "Creating..."
            : "Register"}
        </button>

        <p
          className="auth-switch"
          onClick={() =>
            navigate("/login")
          }
        >
          Already have account? Login
        </p>
      </div>
    </div>
  );
}