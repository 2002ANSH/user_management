import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { fetchUsers } from "./api/userApi";
import UserList from "./pages/UserList";
import CreateUser from "./pages/CreateUser";
import EditUser from "./pages/EditUser";
import UserDetails from "./pages/UserDetails";
import styles from "./App.module.css";

export default function AppRoutes() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers(data);
  };

  return (
    <div className={styles.app}>
      <nav className={styles.navbar}>
        <div className={styles.brand}>User Management</div>
        <Link to="/" className={styles.link}>Users</Link>
        <Link to="/create" className={styles.link}>Create</Link>
      </nav>

      <main className={styles.container}>
        <Routes>
          <Route
            path="/"
            element={<UserList users={users} setUsers={setUsers} />}
          />

          <Route
            path="/create"
            element={<CreateUser users={users} setUsers={setUsers} />}
          />

          <Route
            path="/edit/:id"
            element={<EditUser users={users} setUsers={setUsers} />}
          />

          <Route
            path="/user/:id"
            element={<UserDetails users={users} />}
          />
        </Routes>
      </main>
    </div>
  );
}
