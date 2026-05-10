
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API =
  "https://business-dashboard-backend-ix95.onrender.com";

export default function Login() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // ======================
  // SUBMIT
  // ======================
  const handleSubmit = async () => {
    try {
      if (!email || !password) {
        return toast.warning("Fill all fields");
      }

      setLoading(true);

      // ======================
      // LOGIN
      // ======================
      if (isLogin) {
        const res = await axios.post(
          `${API}/auth/login`,
          {
            email,
            password,
          }
        );

        localStorage.setItem(
          "token",
          res.data.token
        );

        toast.success("Login successful");

        window.location.href = "/";
      }

      // ======================
      // REGISTER
      // ======================
      else {
        if (!name) {
          return toast.warning("Enter name");
        }

        await axios.post(
          `${API}/auth/register`,
          {
            name,
            email,
            password,
          }
        );

        toast.success(
          "Registration successful"
        );

        setIsLogin(true);
      }
    } catch (err) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          {isLogin ? "Login" : "Register"}
        </h1>

        {!isLogin && (
          <input
            style={styles.input}
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />
        )}

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          style={styles.button}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : isLogin
            ? "Login"
            : "Register"}
        </button>

        <p
          style={styles.switch}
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

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#020617,#0f172a)",
  },

  card: {
    width: "350px",
    background: "#1e293b",
    padding: "30px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
  },

  title: {
    color: "white",
    textAlign: "center",
    marginBottom: "10px",
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "#0f172a",
    color: "white",
    fontSize: "15px",
  },

  button: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  switch: {
    color: "#94a3b8",
    textAlign: "center",
    cursor: "pointer",
    fontSize: "14px",
  },
};

