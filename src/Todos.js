import { useState, useEffect } from "react";

function TodosList  ()  {
  // State variables
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data =  await response.json()
        setTodos(data.slice(0,5))

     // Get first 10 todos for display
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTodos(); // Call the function when the component mounts
}, []); // Empty dependency array → runs only once

const toggleCompletion = (id) =>{
    setTodos(todos.map(todo =>
        todo.id === id ? {...todo, completed :!todo.completed} : todo
    ))
}


// Conditional rendering
if (loading) return <p>Loading todos...</p>;
if (error) return <p>Error: {error}</p>;

return (
  <div>
    <h2>Todo List</h2>
    <ul>
        {todos.map(todo =>(
            <li key={todo.id} 
            style={{textDecoration: todo.completed ? "line-through":"none", cursor:"pointer"}}
             onClick={()=>toggleCompletion(todo.id)}>
             {todo.title}

            </li>
        ))}
    </ul>
  </div>
);
};

export default TodosList;
