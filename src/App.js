import styles from "./App.module.css";
import { useState } from "react";

function App() {
  let [tasks, setTask] = useState([]);
  let [newtask, setNewTask] = useState("");

  const handleTasks = () => {
    setTask([...tasks, newtask]);
    // setNewTask("");
  };

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  const handleDelete = (indextodelete) => {
    setTask(tasks.filter((_, index) => index !== indextodelete));
  };
  return (
    <div className="App">
      <div className="addtask">
        <input type="text" onChange={handleChange}></input>
        <button onClick={handleTasks}>Add task</button>
        <Tasks tasks={tasks} onDelete={handleDelete} />
      </div>
    </div>
  );
}

const Tasks = (props) => {
  return (
    <div>
      {props.tasks.map((task, index) => {
        return (
          <div>
            <h1>{task}</h1>
            <button onClick={() => props.onDelete(index)}>X</button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
