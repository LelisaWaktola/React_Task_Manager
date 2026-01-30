import {useState} from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';


function App(){

  const [tasks, setTasks]= useState([]);
  
  const addTask=(taskText)=>{
      setTasks([...tasks,{
        id: Date.now(),
        text: taskText
      }])
  }

  const deleteTask=(id)=>{
      setTasks(tasks.filter(task=>task.id!==id));
  }

  return(
    <>
      <div>
        <h1>Task Manager</h1>
        <TaskForm   addTask={addTask}/>
        <TaskList   tasks={tasks} deleteTask={deleteTask}/>
      </div>
    
    </>
  );
}

export default App;