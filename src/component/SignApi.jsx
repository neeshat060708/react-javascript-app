import { useState } from "react";

function SignAPIForm() {
    const [formData,setFormData]= useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })
    const [error,setError] = useState({});
    const [status,setStatus] = useState({
        type:"idle",
        message:""
    })
    const handleChange = (e)=>{
        const{name,value} = e.target

     setFormData((prev)=>({
        ...prev,
        [name]:value
     }))
     setError((prev)=>({
        ...prev,
        [name]: ""
     }))
     setStatus({
        type:"idle",
        message:""
     })
    }

    const validate = ()=>{
        const newError = {};

        if (!formData.name.trim()) {
           newError.name = "Name is required" 
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
           newError.email = "Name is required" 
        }else if (!emailRegex.test(formData.email)) {
            newError.email ="Please enter a valid email"
        }
          if (!formData.password) {
           newError.password = "password is required" 
        }else if (formData.password.length < 6) {
            newError.password ="Password must be atleast 6 character"
        }

          if (!formData.confirmPassword) {
           newError.confirmPassword = "confirm password is required" 
        }else if (formData.confirmPassword !== formData.password) {
            newError.confirmPassword ="Password do not match"
        }
        return newError
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const validationError = validate()
            setError(validationError)
        if (Object.keys(validationError).length >0) {
           setStatus({
            type:"error",
            message:"Fix the error before submitting"
        })
        return;
        
        }
        try {
           setStatus({
            type:"loading",
            message:"Submitting..."
           })
           const response = await fetch("https://reqres.in/api/register",{
             method: "POST",
             headers:{
                "content-type":"application/json"
             },
             body: JSON.stringify({
                email:formData.email,
                password:formData.password
             })
           }) 
           const data = await response.json()
           if (!response.ok) {
            throw new Error( data.error||"signUp failed");
            
           }
           setStatus({
            type:"success",
            message:"signUp successfull"
           })
           setFormData({
            name: "",
             email: "",
             password: "",
             confirmPassword: ""
           })
           setError({})
        } catch (error) {
           setStatus({
            type:"error",
            message:error.message || "something went wrong"
           }) 
        }
        
    }
     return (
    <form onSubmit={handleSubmit}>
      <h2>Sign Up Form</h2>

      {status.message && <p>{status.message}</p>}

      <div>
        <label>Name</label>
        <br />
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
        {error.name && <p>{error.name}</p>}
      </div>

      <div>
        <label>Email</label>
        <br />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {error.email && <p>{error.email}</p>}
      </div>

      <div>
        <label>Password</label>
        <br />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />
        {error.password && <p>{error.password}</p>}
      </div>

      <div>
        <label>Confirm Password</label>
        <br />
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
        />
        {error.confirmPassword && <p>{error.confirmPassword}</p>}
      </div>

      <button type="submit" disabled={status.type === "loading"}>
        {status.type === "loading" ? "Submitting..." : "Sign Up"}
      </button>
    </form>
  );

}
export default SignAPIForm