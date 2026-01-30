import {useState} from'react';

function TaskForm({addTask}){

    const [text, setText] =useState("")
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        if (!text) return;
        addTask(text);
        
    }
}

export default TaskForm;