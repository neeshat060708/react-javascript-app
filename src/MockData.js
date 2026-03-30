import { useState,useEffect } from "react"


function MockData() {
    const [data,setData] = useState(null)
    const [loading,setLoading] = useState(true)
    const[error,setError] = useState(null)

    useEffect(()=>{
        const fetchData = async () => {
            try {
              const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")
              if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
              }
                const result = await response.json()
                 setData(result)
              
            } catch (error) {
              setError(error.message)  
            } finally {
                setLoading(false)
            }
        }
        
        fetchData()

    },[])

    if(loading) return <p>Loading....</p>
    if(error) return <p>Error{error}</p>

    return (
        <div>
            <h3>{data?.title}</h3>
            <p>{data?.body}</p>
        </div>
    )

}
 export default MockData

   /*//GET
    const res = await fetch("api/users")
    const data = await res.json()
     setUsers(data)
//POST
     const res = await fetch("api/users",{method: "POST",body: JSON.stringify(users)})
     const data = await res.json()
     setUsers((prev)=>[...prev,data])
//PUT
     const res = await fetch (`api/users/${id}`,{method:"PUT",body:JSON.stringify(users)})
     const data = await res.json()
     setUsers((prev=>prev.map(u=> u === u.id? data: u)))
//DELETE
     const res = await fetch(`api/users/{id}`,{method: "DELETE"})
     setUsers((prev=>prev.filter(u=> u.id !== id)))*/