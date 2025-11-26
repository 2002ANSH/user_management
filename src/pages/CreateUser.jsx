import React, { useState } from "react";
import { createUser,fetchUsers } from "../api/userApi";
import UserForm from "../components/UserForm";
import styles from "./CreateUser.module.css";
import { useNavigate } from "react-router-dom";

export default function CreateUser({ users, setUsers }) {
  const navigate = useNavigate();

  const handleCreate = async (formData) => {
    try {
      const response = await fetchUsers(formData);

      const newUser = {
        id: Date.now(),   
        ...formData,
      };

      setUsers((prev) => [...prev, newUser]);

      alert("User created successfully!");
      navigate("/");
    } catch (err) {
      alert("Failed to create user");
    }
  };

  return (
    <div className={styles.container}>
      <h2>Create User</h2>
      <UserForm onSubmit={handleCreate} />
    </div>
  );
}
