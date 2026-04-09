import { useContext } from "react";
import { FormContext } from "./App";

function ContextBtn() {
  const {Formdata,theme,toggletheme}=useContext(FormContext)

  const handleSubmit = () => {
    console.log(JSON.stringify(Formdata, null, 2));
  };

  return (
    <div className="buttons">
      <button onClick={handleSubmit}>Submit</button>

      <button onClick={toggletheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default ContextBtn;