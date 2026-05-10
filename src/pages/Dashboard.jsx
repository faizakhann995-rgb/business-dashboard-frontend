
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../App.css";

const API =
  "https://business-dashboard-backend-ix95.onrender.com";

const api = axios.create({
  baseURL: API,
});

// ======================
// TOKEN AUTO ATTACH
// ======================
api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default function Dashboard() {
  const navigate = useNavigate();

  // ======================
  // STATES
  // ======================
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [editingID, setEditingID] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "Active",
  });

  // ======================
  // AUTH CHECK
  // ======================
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchClients();
  }, []);

  // ======================
  // FETCH CLIENTS
  // ======================
  const fetchClients = async () => {
    try {
      setLoading(true);

      const res = await api.get("/clients");

      setClients(res.data);
    } catch (err) {
      console.log(err);

      toast.error("Failed to load clients");
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // ADD CLIENT
  // ======================
  const addClient = async () => {
    try {
      if (!form.name || !form.email) {
        return toast.warning("Fill all fields");
      }

      const res = await api.post("/clients", form);

      setClients(res.data);

      setForm({
        name: "",
        email: "",
        status: "Active",
      });

      toast.success("Client Added");
    } catch (err) {
      console.log(err);
      toast.error("Add Failed");
    }
  };

  // ======================
  // EDIT CLIENT
  // ======================
  const editClient = async () => {
    try {
      const res = await api.put(
        `/clients/${editingID}`,
        form
      );

      setClients((prev) =>
        prev.map((c) =>
          c._id === editingID ? res.data : c
        )
      );

      setEditingID(null);

      setForm({
        name: "",
        email: "",
        status: "Active",
      });

      toast.success("Client Updated");
    } catch (err) {
      console.log(err);
      toast.error("Update Failed");
    }
  };

  // ======================
  // DELETE CLIENT
  // ======================
  const deleteClient = async (id) => {
    try {
      setClients((prev) =>
        prev.filter((c) => c._id !== id)
      );

      await api.delete(`/clients/${id}`);

      toast.success("Client Deleted");
    } catch (err) {
      console.log(err);

      toast.error("Delete Failed");

      fetchClients();
    }
  };

  // ======================
  // FILTER
  // ======================
  const filteredClients = clients.filter((c) => {
    const name = c?.name || "";
    const email = c?.email || "";

    const matchesSearch =
      name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      email
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || c.status === filter;

    return matchesSearch && matchesFilter;
  });

  // ======================
  // STATS
  // ======================
  const totalClients = clients.length;

  const activeClients = clients.filter(
    (c) => c.status === "Active"
  ).length;

  const pendingClients = clients.filter(
    (c) => c.status === "Pending"
  ).length;

  // ======================
  // LOGOUT
  // ======================
  const logout = () => {
    localStorage.removeItem("token");

    toast.success("Logged Out");

    setTimeout(() => {
      navigate("/login");
    }, 500);
  };

  return (
    <div className="app">

      {/* HEADER */}
      <div className="topbar">
        <h1 className="title">
          Business Dashboard
        </h1>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat-card">
          <h2>{totalClients}</h2>
          <p>Total Clients</p>
        </div>

        <div className="stat-card">
          <h2>{activeClients}</h2>
          <p>Active Clients</p>
        </div>

        <div className="stat-card">
          <h2>{pendingClients}</h2>
          <p>Pending Clients</p>
        </div>
      </div>

      {/* FORM */}
      <div className="form">

        {/* SEARCH */}
        <input
          className="search"
          type="text"
          placeholder="Search clients..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* FILTERS */}
        <div className="filters">
          <button
            className={
              filter === "All"
                ? "active-filter"
                : ""
            }
            onClick={() => setFilter("All")}
          >
            All
          </button>

          <button
            className={
              filter === "Active"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setFilter("Active")
            }
          >
            Active
          </button>

          <button
            className={
              filter === "Pending"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setFilter("Pending")
            }
          >
            Pending
          </button>
        </div>

        {/* INPUTS */}
        <input
          type="text"
          placeholder="Client Name"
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
          placeholder="Client Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm({
              ...form,
              status: e.target.value,
            })
          }
        >
          <option>Active</option>
          <option>Pending</option>
        </select>

        {/* ACTION BUTTON */}
        <button
          className="main-btn"
          onClick={
            editingID
              ? editClient
              : addClient
          }
        >
          {editingID
            ? "Update Client"
            : "Add Client"}
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <p className="loading">
          Loading clients...
        </p>
      )}

      {/* EMPTY */}
      {!loading &&
        filteredClients.length === 0 && (
          <p className="empty">
            No clients found 😶
          </p>
        )}

      {/* GRID */}
      <div className="grid">
        {filteredClients.map((c) => (
          <div
            className="card"
            key={c._id}
          >
            <h3>{c.name}</h3>

            <p>{c.email}</p>

            <span className={c.status}>
              {c.status}
            </span>

            <div className="card-buttons">
              <button
                className="edit-btn"
                onClick={() => {
                  setForm({
                    name: c.name,
                    email: c.email,
                    status: c.status,
                  });

                  setEditingID(c._id);
                }}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() =>
                  deleteClient(c._id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
