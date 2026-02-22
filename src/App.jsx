import { useEffect, useState } from 'react';
import ListToDo from './ListTodo.jsx';

function App() {
  const [taskName, setTaskName] = useState('');
  const [todoList, setTodoList] = useState([]);

  function handleAddTask() {
    if (taskName.trim() === '' || taskName.trim() === undefined) return;

    // check if the tasks field exists in my localstore
    // if exists then add my new to do item into that tasks;
    let tasks = localStorage.getItem('tasks'); // tasks is expected array
    if (tasks) {
      tasks = JSON.parse(tasks);
      tasks.push(taskName);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } else {
      // if no such tasks field present then make it as array.
      const myArr = [taskName];
      console.log(myArr);
      localStorage.setItem('tasks', JSON.stringify(myArr));
    }
    setTaskName('');
    setTodoList((prevList) => {
      return [...prevList, taskName];
    });
  }

  function handleTaskDelete(taskName) {
    const filterdTodo = todoList.filter((task) => {
      if (task === taskName) return false;
      else return true;
    });
    setTodoList(filterdTodo);

    // Bug Fix Task 22/02/2025
    // update the new filterdTodo inside localStorage.setItem("tasks")
  }

  useEffect(() => {
    let tasks = localStorage.getItem('tasks');
    tasks = JSON.parse(tasks);
    if (tasks && tasks?.length && Array.isArray(tasks)) {
      setTodoList(tasks); // populate the state (पोट भरणे)
    }
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          backgroundColor: 'silver',
          padding: '16px',
          minWidth: '400px',
        }}
      >
        <h3>TO DO LIST</h3>
        <hr />
        <InputBox
          taskName={taskName}
          setTaskName={setTaskName}
          handleAddTask={handleAddTask}
        ></InputBox>
        <ListToDo handleTaskDelete={handleTaskDelete} list={todoList} />
      </div>
    </div>
  );
}

function InputBox(props) {
  const { taskName, setTaskName, handleAddTask } = props;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        alignItems: 'flex-start',
      }}
    >
      <input
        value={taskName}
        onChange={(ev) => {
          setTaskName(ev.target.value);
        }}
        placeholder="Your task goes here"
      ></input>
      <button
        style={{ backgroundColor: 'black', padding: '4px', color: 'white' }}
        onClick={handleAddTask}
      >
        Add
      </button>
    </div>
  );
}

export default App;
