import { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = tasks.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    );

    setTasks(updatedTasks);
  };

  return (
    <div className="container">

      <h1>To-Do List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add
        </button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>

            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleComplete(index)}
            />

           <div style={{flex:1, marginLeft:"10px"}}>
               <span className={item.completed ? "completed" : ""}>
               {item.text}
               </span>
           </div>

            <button
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              Delete
            </button>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;