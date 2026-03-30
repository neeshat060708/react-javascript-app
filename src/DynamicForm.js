//Create a dynamic form that allows users to add or remove fields dynamically.

import { useState } from "react";

function DynamicForm() {
     const [fields,setFields] = useState([{value:""}])

     const handleChange = (event,index)=>{
        const newFields = [...fields]
        newFields[index].value = event.target.value
        setFields(newFields)
     }

     const handleAdd = ()=>{
        setFields([...fields,{value:""}])
     }
     const handleRemove = (index)=>{
        const newFields = [...fields]
        newFields.splice(index,1)
        setFields(newFields)
     }
     const handleSubmit = (e)=>{
        e.preventDefault()
        console.log("Form submitted:", fields)
     }
     return(
        <div>
            <h1>Dynamic Form</h1>
            <form onSubmit={handleSubmit}>
            {fields.map((field,index)=>
            <div key={index}>
                <input type="text"
                value={field.value}
                onChange={(e)=>handleChange(e,index)}/>
                <button onClick={()=>handleRemove(index)}>Remove</button>

            </div>
            )}
            <button onClick={handleAdd}>Add Field</button>
            <button type="submit">Submit</button>
            </form>
        </div>
     )

}
export default DynamicForm