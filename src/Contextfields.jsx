import React,{useContext,useState} from "react";
import { FormContext } from "./App";
function Contextfields(){
    const { Formdata, setFormdata } = useContext(FormContext);
    const handleChange=(e)=>{
        setFormdata({
            ...Formdata,
            [e.target.name]:e.target.value
        })

    }
    return(
        <div className="fields">
            
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={Formdata.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={Formdata.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={Formdata.password}
        onChange={handleChange}
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={Formdata.phone}
        onChange={handleChange}
      />

      <input
        type="date"
        name="dob"
        value={Formdata.dob}
        onChange={handleChange}
      />

      {/* Gender */}
      <div className="gender">
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={Formdata.gender === "Male"}
            onChange={handleChange}
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={Formdata.gender === "Female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

      <textarea
        name="address"
        placeholder="Address"
        value={Formdata.address}
        onChange={handleChange}
      />
    </div>
    )
}
export default Contextfields;