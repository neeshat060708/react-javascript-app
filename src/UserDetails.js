import { useState,useEffect } from "react";
import { useParams,Link } from "react-router-dom";

function UserDetails() {
    const {id} = useParams()
    const [users,setUseres]= useState(null)

    useEffect(()=>{
        const fetchUserDetails = async () => {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`) 
        const result =  await response.json()
        setUseres(result)
        }
        fetchUserDetails()
    },[id])

    if(!users) return <p>Loading user details...</p>

    return(
         <div>
            <h2>{users.name}'s Details</h2>
            <p><strong>Email:</strong>{users.email}</p>
            <p><strong>Phone:</strong>{users.phone}</p>
            <Link to="/users">Back to Users</Link>
         </div>
    )
}
export default UserDetails