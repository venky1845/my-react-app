import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./UseDetails.css";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) {
    return <h2 className="loading-text">Loading...</h2>;
  }

  return (
    <div className="page">

      <h1 className="page-title">User Details</h1>

      <Link to="/" className="back-button">Back to List</Link>

      <div className="detail-card">
        <div className="section-heading">Contact Info</div>
        <div className="info-row">
          <span className="info-label">Name:</span>
          <span className="info-value">{user.name}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Username:</span>
          <span className="info-value">{user.username}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Email:</span>
          <span className="info-value">{user.email}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Phone:</span>
          <span className="info-value">{user.phone}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Website:</span>
          <span className="info-value">{user.website}</span>
        </div>
        <div className="section-heading">Company</div>
        <div className="info-row">
          <span className="info-label">Company:</span>
          <span className="info-value">{user.company.name}</span>
        </div>
        <div className="section-heading">Address</div>
        <div className="info-row">
          <span className="info-label">Street:</span>
          <span className="info-value">{user.address.street}</span>
        </div>
        <div className="info-row">
          <span className="info-label">City:</span>
          <span className="info-value">{user.address.city}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Zip Code:</span>
          <span className="info-value">{user.address.zipcode}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Latitude:</span>
          <span className="info-value">{user.address.geo.lat}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Longitude:</span>
          <span className="info-value">{user.address.geo.lng}</span>
        </div>
      </div>
    </div>
  );
}
export default UserDetails;