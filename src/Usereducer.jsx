import React, { useReducer } from "react";
import "./Usereducer.css";

const initialState = {
  name: "", email: "", phone: "", address: "",
  city: "", state: "", country: "", zip: "", dob: "", gender: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function Usereducer() {
  const [formData, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e) =>
    dispatch({ type: "UPDATE_FIELD", field: e.target.name, value: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in Name, Email and Phone.");
      return;
    }
    alert("Registration Successful!");
    dispatch({ type: "RESET" });
  };

  return (
    <div className="page">
      <div className="card">

        <div className="card-header">
          <h2>Registration Form</h2>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="grid">

            <div className="field full">
              <label>Full Name <span className="req">*</span></label>
              <input name="name" type="text" placeholder="Jane Doe"
                value={formData.name} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Email <span className="req">*</span></label>
              <input name="email" type="email" placeholder="jane@email.com"
                value={formData.email} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Phone <span className="req">*</span></label>
              <input name="phone" type="tel" placeholder="+1 234 567 8900"
                value={formData.phone} onChange={handleChange} />
            </div>

            <div className="field full">
              <label>Street Address</label>
              <input name="address" type="text" placeholder="123 Main Street"
                value={formData.address} onChange={handleChange} />
            </div>

            <div className="field">
              <label>City</label>
              <input name="city" type="text" placeholder="New York"
                value={formData.city} onChange={handleChange} />
            </div>

            <div className="field">
              <label>State</label>
              <input name="state" type="text" placeholder="NY"
                value={formData.state} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Country</label>
              <input name="country" type="text" placeholder="United States"
                value={formData.country} onChange={handleChange} />
            </div>

            <div className="field">
              <label>ZIP Code</label>
              <input name="zip" type="number" placeholder="10001"
                value={formData.zip} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Date of Birth</label>
              <input name="dob" type="date"
                value={formData.dob} onChange={handleChange} />
            </div>

            <div className="field">
              <label>Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

          </div>

          <div className="btn-row">
            <button type="button" className="btn-reset"
              onClick={() => dispatch({ type: "RESET" })}>
              Reset
            </button>
            <button type="submit" className="btn-submit">
              Submit →
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}