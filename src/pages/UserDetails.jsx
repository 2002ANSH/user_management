import React, { useEffect, useState } from "react";
import { fetchUser } from "../api/userApi";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./UserDetails.module.css";
import toast from "react-hot-toast";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      if (!id) return;
      try {
        const u = await fetchUser(id);
        setUser(u);
      } catch (err) {
        toast.error("Failed to load user.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found.</div>;

  return (
    <div className={styles.card}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3>{user.name}</h3>
        <div>
          <button onClick={() => navigate(-1)} style={{ marginRight: 8 }}>Back</button>
          <button onClick={() => navigate(`/edit/${user.id}`)}>Edit</button>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.label}>Email</div>
        <div className={styles.value}>{user.email}</div>
      </div>

      <div className={styles.row}>
        <div className={styles.label}>Phone</div>
        <div className={styles.value}>{user.phone}</div>
      </div>

      <div className={styles.row}>
        <div className={styles.label}>Website</div>
        <div className={styles.value}>{user.website}</div>
      </div>

      <div className={styles.row}>
        <div className={styles.label}>Username</div>
        <div className={styles.value}>{user.username}</div>
      </div>
    </div>
  );
}
