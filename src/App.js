import React, { useState } from "react";
import "./App.css"; // Import CSS

function Greeting({ name }) {
  return <h2 className="greeting">Hello, {name} 👋</h2>;
}

function TaskList({ tasks }) {
  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index} className="task-item">
          ✅ {task}
        </li>
      ))}
    </ul>
  );
}

function TaskForm({ addTask }) {
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      addTask(input);
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Enter a new task..."
        className="task-input"
      />
      <button type="submit" className="add-btn">Add</button>
    </form>
  );
}

function App() {
  const [tasks, setTasks] = useState(["Learn React", "Build Projects"]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  return (
    <div className="container">
      <h1>TO-DO List using React Concepts</h1>
      <Greeting name="Vedika" />
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
