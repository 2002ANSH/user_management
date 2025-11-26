import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchUser, updateUser } from "../api/userApi";
import UserForm from "../components/UserForm";
import toast from "react-hot-toast";

export default function EditUser({ users, setUsers }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const currentUser = users.find(u => u.id === parseInt(id));

    useEffect(() => {
        async function load() {
            try {
                if (!id) throw new Error("Invalid user id");
                const u = await fetchUser(id);
                setUser({
                    name: u.name || "",
                    email: u.email || "",
                    phone: u.phone || "",
                });
            } catch (err) {
                toast.error("Failed to load user.");
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [id]);


    const handleUpdate = async (data) => {
        try {
            await updateUser(id, data);
            if (setUsers) {
                setUsers(prev =>
                    prev.map(u => (u.id === parseInt(id) ? { ...u, ...data } : u))
                );
            }
            toast.success("User updated (simulated).");
            navigate("/");
        } catch (err) {
            toast.error("Update failed.");
        }
    };

    if (loading) return <div>Loading user...</div>;
    if (!user) return <div>User not found.</div>;

    return (
        <div>
            <h2>Edit User</h2>
            <UserForm
                initialData={{
                    name: currentUser?.name || "",
                    email: currentUser?.email || "",
                    phone: currentUser?.phone || ""
                }}
                onSubmit={handleUpdate}
                submitLabel="Update"
            />

        </div>
    );
}
