import React, { useState, useRef, useEffect } from 'react';
import "./ToDo.css"

export default function ToDo() {
  const [task, settask] = useState("");
  const [tasks, settasks] = useState(() => {
    const saved = localStorage.getItem("todo-tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const inputref = useRef();

  useEffect(() => {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addtasks = () => {
    if (task.trim() === "") {
      return;
    }
    settasks([...tasks, task]);
    settask("");
    inputref.current.focus();
  };

  const deletetask = (index) => {
    const newTasks = tasks.filter((t, i) => i !== index);
    settasks(newTasks);
  };

  const inputchange = (e) => {
    settask(e.target.value);
  };

  return (
    <div className="todo-container">

      <h2>Todo List</h2>

      <div className="input-section">
        <input
          ref={inputref}
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={inputchange}
        />

        <button onClick={addtasks}>Add</button>
      </div>

      <table>

        <thead>
          <tr>
            <th>S.No</th>
            <th>Task Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((t, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{t}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deletetask(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}