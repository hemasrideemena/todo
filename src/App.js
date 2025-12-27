import{Routes, Route, Link} from "./react-router-dom";
import {useState} from "react";
import {useTodo} from "./TodoProvider";


function Home(){
  const [text,setText]=useState("");
  const {todos, addTodo, toggleTodo,deleteTodo}=useTodo("");

  const submitHandler=(e)=>{
    e.preventDefault();
    if(!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <div style={{padding:"20px"}}>
      <h2>TODO APP</h2>

      <form onSubmit={submitHandler}>
        <input
          value={text}
          onChange={(e)=>setText(e.target.value)}
          placeholder="ADD todo"
        />
        <button>Add</button>
      </form>
    </div>
  );
  function About(){
    return <h3 style={{ padding: "20px"}}>Simple React TODO App</h3>
  }
 export default function App() {
      return (
        <>
        <nav style={{ padding: "10px", backgroung: "#222"}}>
        <Link to = "/" style={{color:"white",marginRight:"10px"}}>Home</Link>
         <Link to = "/about" style={{color:"white"}}>About</Link>
        </nav>
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/about" element={<About/>} />
</Routes>
</>
     );
    }
  }
export default Home;