import './to-do-listCard.css';
import check from './images.png';
import { useState } from 'react';
import garb from './gar.jpg';

function ToDoList() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [showError, setShowError] = useState(false);

  // function to take Task and put it inside setInput
  const fetchTask = e => {
    setInput(e.target.value);
  };

  // function when user press enter button
  const keyDown = e => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  // add the task from the input, showing a message when it is empty
  const addTask = () => {
    if (!input.trim()) {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    } else {
      setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false }]);
      setInput('');
    }
  };

  // remove one task
  const removeTask = deleteid => {
    setTasks(tasks.filter(task => task.id !== deleteid));
  };

  // tick or untick a task
  const handleCheck = id => {
    setTasks(
      tasks.map(task => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  return (
    <div className="main">
      <div className="main_CardContainer">
        <div className="headcont">
          <img src={check} alt="" className="check" />
          <h2>To-Do List</h2>
        </div>
        <div className="inputcont">
          <input
            placeholder="Add your task"
            aria-label="New task"
            className="inputuser"
            value={input}
            onChange={fetchTask}
            onKeyDown={keyDown}
          />
          <button className="add" onClick={addTask}>
            ADD
          </button>
        </div>
        {showError && <p id="error">Please enter a task</p>}
        <ul className="tasks">
          {tasks.map(task => (
            <li key={task.id} className="listcont">
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => handleCheck(task.id)}
                />
                <span className={task.done ? 'done' : ''}>{task.text}</span>
              </label>
              <button
                className="delete"
                aria-label={`Delete ${task.text}`}
                onClick={() => removeTask(task.id)}
              >
                <img src={garb} alt="" className="garb" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ToDoList;
