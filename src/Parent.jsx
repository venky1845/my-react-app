import React from "react";
import Child from "./Child";
function Parent() {
    const employees = [
        {
            name: "Venkatesh",
            age: 23,
            email: "venky@gmail.com",
            phone: "9876543210",
            city: "Hyderabad",
            qualification: "B.Tech",
            experience: 1
        },
        {
            name: "Ravi",
            age: 25,
            email: "ravi@gmail.com",
            phone: "9123456780",
            city: "Chennai",
            qualification: "MCA",
            experience: 2
        },
        {
            name: "Suresh",
            age: 26,
            email: "suresh@gmail.com",
            phone: "9988776655",
            city: "Bangalore",
            qualification: "B.Sc",
            experience: 3
        },
        {
            name: "Kiran",
            age: 24,
            email: "kiran@gmail.com",
            phone: "9012345678",
            city: "Pune",
            qualification: "B.Com",
            experience: 2
        },
        {
            name: "Arjun",
            age: 27,
            email: "arjun@gmail.com",
            phone: "9090909090",
            city: "Mumbai",
            qualification: "MBA",
            experience: 4
        }
    ]
    return (
        <div>
            {employees.map((emp, index) => (
                <Child
                    key={index}
                    name={emp.name}
                    age={emp.age}
                    email={emp.email}
                    phone={emp.phone}
                    city={emp.city}
                    qualification={emp.qualification}
                    experience={emp.experience}
                />
            ))}
        </div>
    );
}
export default Parent;