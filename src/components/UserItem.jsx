import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./UserItem.module.css";

export default function UserItem({ user, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className={styles.row}>
      <div className={styles.cell}>
        <div style={{ fontWeight: 700 }}>{user.name}</div>
        <div style={{ color: "#6b7280", fontSize: 13 }}>{user.email}</div>
      </div>

      <div style={{ width: 160, textAlign: "left", color: "#0f172a" }}>
        {user.phone}
      </div>

      <div className={styles.actions}>
        <Link to={`/user/${user.id}`} className={`${styles.btn} ${styles.btnView}`}>View</Link>
        <button onClick={() => navigate(`/edit/${user.id}`)} className={`${styles.btn} ${styles.btnEdit}`}>Edit</button>
        <button onClick={() => onDelete(user.id)} className={`${styles.btn} ${styles.btnDelete}`}>Delete</button>
      </div>
    </div>
  );
}
