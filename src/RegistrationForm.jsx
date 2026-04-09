import { useState } from "react";
import "./index.css";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    dob: "",
    gender: "",
  });

  const [focused, setFocused] = useState("");
  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(true);
    console.log(formData);
  };

  // Helper: add "active" class when a field is focused or has a value
  const cls = (name) =>
    "field" + (focused === name || formData[name] ? " active" : "");

  if (done) {
    return (
      <div className="container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>You're all set!</h2>
          <p>Your account has been created successfully.</p>
          <button className="btn" onClick={() => setDone(false)}>
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="card">
        {/* Header */}
        <div className="card-header">
          <div className="logo">✦</div>
          <h1 className="title">Create Account</h1>
          <p className="subtitle">Join us today — it's free forever</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid">

            {/* First Name */}
            <div className={cls("firstName")}>
              <label>First Name</label>
              <input
                name="firstName"
                type="text"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                onFocus={() => setFocused("firstName")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Last Name */}
            <div className={cls("lastName")}>
              <label>Last Name</label>
              <input
                name="lastName"
                type="text"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                onFocus={() => setFocused("lastName")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Email — full width */}
            <div className={cls("email") + " full"}>
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Password — full width */}
            <div className={cls("password") + " full"}>
              <label>Password</label>
              <input
                name="password"
                type="password"
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Phone */}
            <div className={cls("phone")}>
              <label>Phone</label>
              <input
                name="phone"
                type="tel"
                placeholder="+1 555 000 0000"
                value={formData.phone}
                onChange={handleChange}
                onFocus={() => setFocused("phone")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Date of Birth */}
            <div className={cls("dob")}>
              <label>Date of Birth</label>
              <input
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                onFocus={() => setFocused("dob")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Address — full width */}
            <div className={cls("address") + " full"}>
              <label>Address</label>
              <input
                name="address"
                type="text"
                placeholder="123 Main Street"
                value={formData.address}
                onChange={handleChange}
                onFocus={() => setFocused("address")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* City */}
            <div className={cls("city")}>
              <label>City</label>
              <input
                name="city"
                type="text"
                placeholder="New York"
                value={formData.city}
                onChange={handleChange}
                onFocus={() => setFocused("city")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* State */}
            <div className={cls("state")}>
              <label>State</label>
              <input
                name="state"
                type="text"
                placeholder="NY"
                value={formData.state}
                onChange={handleChange}
                onFocus={() => setFocused("state")}
                onBlur={() => setFocused("")}
              />
            </div>

            {/* Gender — full width */}
            <div className={cls("gender") + " full"}>
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                onFocus={() => setFocused("gender")}
                onBlur={() => setFocused("")}
              >
                <option value="">Select gender…</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer_not">Prefer not to say</option>
              </select>
            </div>

          </div>

          {/* Submit */}
          <button type="submit" className="btn">
            Create My Account →
          </button>
        </form>

        {/* Footer */}
        <p className="footer-note">
          Already have an account?{" "}
          <a href="#" className="link">Sign in</a>
        </p>
      </div>
    </div>
  );
}

export default RegistrationForm;