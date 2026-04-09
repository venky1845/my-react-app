import React, { useState, useRef } from "react";
import "./UseRef.css";

function UseRef() {
  // Store the form values
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    role: ""
  });

  // profileImage is null by default — no photo shown
  const [profileImage, setProfileImage] = useState(null);

  // useRef to access the hidden file input
  const fileInputRef = useRef(null);

  // Update form values when user types
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setProfileData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Show preview when user picks an image
  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setProfileImage(imageUrl);
    }
  };

  // Trigger the hidden file input when circle is clicked
  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="profile-container">
      <div className="profile-card">

        {/* Profile Photo — shows grey circle if no photo yet */}
        <div className="image-wrapper" onClick={handleImageClick}>

          {profileImage ? (
            // Show uploaded image
            <img
              src={profileImage}
              alt="Profile"
              className="profile-image"
            />
          ) : (
            // Show empty grey circle with camera icon
            <div className="image-placeholder">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              Add Photo
            </div>
          )}

          <div className="edit-overlay">✏ Change</div>
        </div>

        {/* Hidden file picker */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden-input"
          onChange={handleImageChange}
        />

        {/* Card Heading */}
        <h2 className="card-title">My Profile</h2>
        <p className="card-subtitle">Fill in your details below</p>

        {/* Form Fields */}
        <div className="form-section">

          <div className="field-group">
            <label className="field-label" htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={profileData.name}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={profileData.email}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="role">Role</label>
            <input
              id="role"
              type="text"
              name="role"
              placeholder="Enter your role"
              value={profileData.role}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>

          <button className="save-btn">Save Profile</button>

        </div>
      </div>
    </div>
  );
}

export default UseRef;