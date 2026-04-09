import React from "react";

function Child({ name, age, email, phone, city, qualification, experience }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>City: {city}</p>
      <p>Qualification: {qualification}</p>
      <p>Experience: {experience} years</p>
    </div>
  );
}

export default Child;