import React,{useCallback,useState} from "react";
import ChildCallback from "./ChildCallback";
import "./Callback.css";


function UseCallback(){
    const [number,setNumber]=useState(1);
    const [dark,setdark]=useState(false);
    const getitems=useCallback(()=>{
        return [number,number+1,number+2,number+3]
    },[number])
    const theme={
        backgroundColor: dark ? "#333" : "#fff",
        color: dark ? "#fff" : "#333",
        padding: "20px",
    }
    return(
        <div className="callback-container" style={theme}>
            <input
            type="number"
            value={number}
            onChange={(e) => setNumber(parseInt(e.target.value))}
            />
            <button onClick={() => setdark(!dark)}>{dark ?"Light Theme":"Dark Theme"}</button>
            <ChildCallback getitems={getitems}/>
        </div>
    )
}
export default UseCallback;