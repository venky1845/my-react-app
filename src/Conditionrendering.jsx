import React from "react";
function Conditionrendering(){
    const cricketers=[
        {
            name:"Rohit",
            runs:"10000"
        },
        {
            name:"virat",
            runs:"20000"
        },
    ]
    return (
        <div>
            {cricketers.length>0 ? (
                <ol>
                {cricketers.map((cricketers, index) => (
                    <li key={index}>{cricketers.name}-{cricketers.runs}</li>
                ))}
                </ol>
            ):(
                <p>No cricketers</p>
            )} 
            
        </div>
    )
    
}
export default Conditionrendering;