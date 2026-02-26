
import { useState } from 'react';


function ToDo() {

  const[tasks, setTasks] = useState(["take a shower", "go to the gym", "eat breakfast"]);
  const[taskInput, setTaskInput] = useState("");

  function handleSubmit(event) {
    setTaskInput(event.target.value);
  }

function addTask(event) {
  event.preventDefault();
  setTasks(t=>[...t, taskInput]);
      if (taskInput.trim() === "") return; // optional
  setTaskInput("");
  
}
function deleteTask(index) {
  const UpdatedTasks = tasks.filter((_, i) => i !== index);
  setTasks(UpdatedTasks);
}


  return (
    <>
       <h1>To Do List</h1>
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={taskInput}
          onChange={handleSubmit}
        />
        <button type="submit" className="add-task-button">
          Add Task
        </button>
      </form>
     <ol>
      {tasks.map((task, index) => (
        <li key={index}>{task}
        <button
          className="delete-task-button"
          onClick={() => deleteTask(index)}
        >
          Delete
        </button>

        </li>
        
      ))}
      
      </ol>
    
    </>
    
  )
}


 

export default ToDo
