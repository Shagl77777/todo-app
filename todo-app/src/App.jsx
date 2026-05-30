import { useState } from "react";
import "./App.css";

function App() {
  
const [text, setText] = useState("");
const [todo, setTodo] = useState([]);
const [filter, setFilter] = useState("all");

const filteredTodos = todo.filter((todos) => {
  if(filter === "active") return !todos.done;
  if(filter === "completed") return todos.done;
  return true;
})

const addTodo  = () => {
  if(!text.trim())return;
  setTodo([...todo,{
   id: Date.now(),
   text: text,
   date: new Date().toLocaleDateString(),
   done: false,
  }])
  setText("")
}


const toggleTask = (id) => {
  setTodo(todo.map((item) => item.id === id
? {...item, done: !item.done}: item))
}

const deledet = (id) => {
 setTodo(todo.filter((item) => item.id !== id))
}

const completedTask = todo.filter((item) => item.done).length
  return(

    <div className="todo-header">
      <div className="todo-intro">
      <h1>My Todo List</h1>
      <p className="subtitle">Stay organized. Get things done.</p>
      </div>
      <div className="todo-input">
        <input type="text" 
        value={text}
        onChange={(e) => setText(e.target.value)}
       />
        <button className="addBtn" onClick={()=> addTodo()}>+ Add Task</button>
        </div>
        <div className="todo-btn">
          <button onClick={()=> setFilter("all")}> All</button>
          <button onClick={()=> setFilter("active")}>Active</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>
        <div className="todo-list">
          
          <ul className="todo-items">
            
            {filteredTodos.map((item) => (          
              <li className="todo-item" key={item.id}>
               <div className="list-left">
                <button className={`circke-btn ${item.done ? "done" : ""}`} 
                onClick={() => toggleTask(item.id)}>
                  {item.done ?<span className="check">✔</span> : " " }</button>
                
                <div className="text-box">
                <h3>{item.text}</h3>
                <p>{item.date}</p>
                </div>
                </div>
               
                <button className="delete-btn" onClick={()=> deledet(item.id)}>🗑️</button>
                </li>
            ))}
          </ul>
          <div className="todo-footer">
          <h3>{completedTask} of {todo.length} tasks completed</h3>
          <p>Clear completed</p>
          </div>
          
        </div>
      
    
    
    </div>
  )
}


export default App;