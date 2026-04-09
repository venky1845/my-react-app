import React,{useState,useEffect} from "react";
import "./Callback.css";
function ChildCallback({getitems}){
    const [items,setitems]=useState([])
    useEffect(()=>{
        setitems(getitems());
    },[getitems])
    return (
      <div className="items-container">
        {items.map((items,index) => (
          <div key={index}>{items}</div>
        ))}
      </div>
    );
}
export default ChildCallback;