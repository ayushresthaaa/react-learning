import styles from "./App.module.css";
import { useState } from "react";

function App() {
  let [tasks, setTask] = useState([]);
  let [newtask, setNewTask] = useState("");
  const [completed, setCompleted] = useState([]);

  // let [color] = useState()
  const handleTasks = () => {
    if (newtask.trim() !== "") {
      setTask([...tasks, newtask]);
      setNewTask("");
    }
  };

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  const handleDelete = (indextodelete) => {
    setTask(tasks.filter((_, index) => index !== indextodelete));
    setCompleted(
      completed
        .filter((index) => index !== indextodelete)
        .map((index) => (index > indextodelete ? index - 1 : index))
    );
  };
  const handldeComplete = (newcomplete) => {
    if (!completed.includes(newcomplete)) {
      setCompleted([...completed, newcomplete]);
    }
  };
  return (
    <div className={styles.App}>
      <div className={styles.addtask}>
        <input
          type="text"
          value={newtask}
          onChange={handleChange}
          placeholder="Enter a task"
        />
        <button onClick={handleTasks}>Add task</button>
        <Tasks
          tasks={tasks}
          onDelete={handleDelete}
          completeList={completed}
          onComplete={handldeComplete}
          color="black"
        />
      </div>
    </div>
  );
}

const Tasks = (props) => {
  return (
    <div>
      {props.tasks.map((task, index) => {
        return (
          <div key={index}>
            <h1
              style={{
                color: props.completeList.includes(index) ? "green" : "black",
              }}
            >
              {task}
            </h1>
            <button onClick={() => props.onDelete(index)}>X</button>
            <button onClick={() => props.onComplete(index)}>Complete</button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
s
