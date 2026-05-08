import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API = "https://client-backend-1hin.onrender.com";

  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "Active",
  });
const [editingID, seteditingID] = useState(null);
  // GET CLIENTS
  const fetchClients = async () => {
    try {
      const res = await axios.get(`${API}/clients`);
      setClients(res.data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // ADD CLIENT
  const addClient = async () => {
    if (!form.name || !form.email) return alert("Fill all fields");

    try {
      await axios.post(`${API}/clients`, form);
      setForm({ name: "", email: "", status: "Active" });
      fetchClients();
    } catch (err) {
      console.log("Add error:", err);
    }
  };

  // EDIT CLIENT
  const editClient = async () =>{
    try{
      await axios.put(`${API}/clients/${editingID}`, form);
      fetchClients();
      setForm({name : "", email :"", status : "Active"})
      setEditingID(null);
    }
    catch(err){
      console.log("Edit error:", err);
    }
  }

  // DELETE CLIENT
  const deleteClient = async (id) => {
    try {
      await axios.delete(`${API}/clients/${id}`);
      fetchClients();
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  return (
    <div className="app">
      <h1 className="title">Business Dashboard</h1>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Active</option>
          <option>Pending</option>
          
        </select>

        <button onClick={editingID ? editClient : addClient}>
          {editingID ? "Update Client" : "Add Client"}
        </button>
      </div>

      {/* CLIENT LIST */}
      <div className="grid">
        {clients.map((c) => (
          <div className="card" key={c._id}>
            <h3>{c.name}</h3>
            <p>{c.email}</p>
            <span className={c.status}>{c.status}</span>
          <button onClick={
            ()=>{
              setForm({
                name: c.name,
                email: c.email,
                status: c.status
              })
              seteditingID(c._id)
            }
          }>Edit</button>
            <button class="delete"
  onClick={() => {
    console.log("DELETE ID:", c._id);
    deleteClient(c._id);
  }}
>
  Delete
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;