import "./Contextform.css";
import ContextBtn from "./ContextBtn";
import Contextfields from "./Contextfields";

function Contextform() {
  return (
    <div className="form-container">
      <h2>Registration Form</h2>
      <Contextfields />
      <ContextBtn />
    </div>
  );
}

export default Contextform;