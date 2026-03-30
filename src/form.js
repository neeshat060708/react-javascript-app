import { useState } from "react";

function SimpleForm() {
    
    const [value,setValue] = useState("")
    const [birthdate,setBirthDate] =useState("")

    const handlesubmit=(e)=>{
        e.preventDefault()
        console.log("Enter user name",value)
    
    }

    return(
        <div className="form-container">
        <div className="form">
            <h1>Verint Sample Form</h1>
            <form onSubmit={handlesubmit} >

            <label>User Name</label> 
            <input
            type="text"
            placeholder="Enter user name"
            value={value}
            onChange={(e)=>setValue(e.target.value)}
             />
             <br></br>
             <label>Birth Date</label>
             <input
            type="date"
            placeholder=""
            value={birthdate}
            onChange={(e)=>setBirthDate(e.target.value)}
             />
             <br></br>
             <button type="submit" onClick={console.log("submit button clicked")}> Submit</button>
            
             </form>
        
        </div>
        </div>
    )


}
export default SimpleForm
