import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../api/userApi";
import UserItem from "../components/UserItem";
import styles from "./UserList.module.css";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError("Failed to load users. Try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    if (!id) return;
    if (!confirm("Delete this user? (This is simulated with JSONPlaceholder)")) return;
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
      toast.success("User removed (simulated).");
    } catch (err) {
      toast.error("Delete failed.");
    }
  }

  const filtered = users.filter(u =>
    (u.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (u.email || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className={styles.headerRow}>
        <h2>Users</h2>
        <div className={styles.controls}>
          <input className={styles.search} placeholder="Search name or email" value={search} onChange={e => setSearch(e.target.value)} />
          <button onClick={() => navigate('/create')}>Create User</button>
          <button onClick={load}>Refresh</button>
        </div>
      </div>

      {loading && <div>Loading users...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      {!loading && !error && (
        <div className={styles.grid}>
          {filtered.map(u => (
            <UserItem key={u.id} user={u} onDelete={handleDelete} />
          ))}
          {filtered.length === 0 && <div style={{ color: "#6b7280" }}>No users found.</div>}
        </div>
      )}
    </div>
  );
}
