import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API =
  "https://business-dashboard-backend-ix95.onrender.com";

export default function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // ======================
  // HANDLE INPUT
  // ======================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ======================
  // SUBMIT
  // ======================
  const handleSubmit = async () => {
    try {
      // LOGIN
      if (isLogin) {
        const res = await axios.post(
          `${API}/auth/login`,
          {
            email: form.email,
            password: form.password,
          }
        );

        localStorage.setItem(
          "token",
          res.data.token
        );

        toast.success("Login Success");

        navigate("/");
      }

      // REGISTER
      else {
        if (
          !form.name ||
          !form.email ||
          !form.password
        ) {
          return toast.warning(
            "Fill all fields"
          );
        }

        await axios.post(
          `${API}/auth/register`,
          form
        );

        toast.success(
          "Registered Successfully. Now login."
        );

        setIsLogin(true);
      }
    } catch (err) {
  console.log("REGISTER ERROR:", err.response?.data);

  toast.error(
    err.response?.data?.message ||
      "Something went wrong"
  );
}
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {isLogin ? "Login" : "Register"}
        </h2>

        {/* NAME (ONLY REGISTER) */}
        {!isLogin && (
          <input
            style={styles.input}
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />
        )}

        <input
          style={styles.input}
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          style={styles.input}
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button
          style={styles.button}
          onClick={handleSubmit}
        >
          {isLogin ? "Login" : "Register"}
        </button>

        <p
          style={styles.toggle}
          onClick={() =>
            setIsLogin(!isLogin)
          }
        >
          {isLogin
            ? "No account? Register"
            : "Already have account? Login"}
        </p>
      </div>
    </div>
  );
}

// ======================
// SIMPLE MODERN UI
// ======================
const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
  },
  card: {
    width: "320px",
    padding: "25px",
    borderRadius: "12px",
    background: "#1e293b",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: {
    color: "white",
    textAlign: "center",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  toggle: {
    color: "#cbd5e1",
    textAlign: "center",
    cursor: "pointer",
    fontSize: "13px",
  },
};