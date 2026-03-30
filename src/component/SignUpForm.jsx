import { useState } from "react";

function SignUpForm() {
    const [formData,setFormData]= useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })
    const [error,setError] = useState({})

    const handleChange = (e)=>{
        setFormData({...formData,
            [e.target.name]: e.target.value
        })
    }
    const validate = ()=>{
        let newError = {};

        if (!formData.name.trim()) {
           newError.name = "Name is required" 
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
           newError.email = "Please enter a valid email"  
        }
        if (formData.password.length <6) {
           newError.password = "Password must be at leat 6 character" 
        }
          if (formData.confirmPassword !== formData.password) {
           newError.confirmPassword = "Password do not match" 
        }
        return newError
    }
    const handleSubmit = (e)=>{
        e.preventDefault()
    
    const validationError = validate()
    setError(validationError)
    if (Object.keys(validationError).length === 0) {
        alert("signUp successful")
    }
}
    return(
        <form onSubmit={handleSubmit}>
        <h2>Sign Up form</h2>
        <div>
            <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            />
            {error.name && <p style={{color:"red"}}>{error.name}</p>}
        </div>
          <div>
            <input
            type="text"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            />
            {error.email && <p style={{color:"red"}}>{error.email}</p>}
        </div>
          <div>
            <input
            type="text"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            />
            {error.password && <p style={{color:"red"}}>{error.password}</p>}
        </div>
          <div>
            <input
            type="text"
            name="confirmPassword"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            />
            {error.confirmPassword && <p style={{color:"red"}}>{error.confirmPassword}</p>}
        </div>
        <button type="submit">Sign Up</button>
        </form>
    )
}
    
export default SignUpForm