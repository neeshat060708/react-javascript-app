import { useState,useEffect } from "react";
import {  Link } from "react-router-dom";

function UserList() {
    
    const [users,setUseres] = useState([])
    const [loading,setLoading] = useState(true)
    const[error,setError] = useState(null)

    useEffect(() =>{
        const fetchUsers = async () => {
            try {
               const response = await fetch("https://jsonplaceholder.typicode.com/users") 
               if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const result = await response.json()
                setUseres(result)
            } catch (error) {
               setError(error.message) 
            } finally{
                setLoading(false)
            }
        }
        
        fetchUsers()
    },[])

    if(loading) return <p>Loading....</p>
    if(error) return <p>Error:{error}</p>

    return (
        <div>
            <h2>Users List</h2>
            <ul>
                {users.map((users) =>
                <li key={users.id}>
    
                     <Link to={`/users/${users.id}`}>
                  {users.name}
                
                  </Link> 
                  
                </li>
                )}
            </ul>
        </div>
    )
}
export default UserList