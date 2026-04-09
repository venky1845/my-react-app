import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./UseDetails.css";  

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="page">

      <h1 className="page-title">User List</h1>

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-card">
            <Link to={`/user/${user.id}`} className="user-link">
              {user.name}
            </Link>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default UserList;