import React, { useState, useEffect } from "react";
import "./CRUD.css";

export default function CRUD() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  const API_URL = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      })
      .catch(() => console.error("Error fetching users"));
  }, []);

  const handleAdd = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      return;
    }
    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const newUser = { ...data, id: users.length + 1 };
        setUsers([...users, newUser]);
        setName("");
        setEmail("");
      })
      .catch(() => console.error("Error adding user"));
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditingId(user.id);
  };

  const handleUpdate = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      return;
    }

    fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editingId,
        name: trimmedName,
        email: trimmedEmail,
      }),
    })
      .then((res) => res.json())
      .then((updatedUser) => {
        const updatedList = users.map((user) =>
          user.id === editingId ? updatedUser : user
        );
        setUsers(updatedList);
        setName("");
        setEmail("");
        setEditingId(null);
      })
      .catch(() => console.error("Error updating user"));
  };

  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setUsers(users.filter((user) => user.id !== id));
      })
      .catch(() => console.error("Error deleting user"));
  };

  return (
    <div className="crud-container">
      <h2>CRUD Operations Using API</h2>

      <div className="form-section">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {editingId ? (
          <button className="btn-update" onClick={handleUpdate}>
            Update
          </button>
        ) : (
          <button className="btn-add" onClick={handleAdd}>
            Add
          </button>
        )}
      </div>

      <table className="crud-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(user)}>
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}