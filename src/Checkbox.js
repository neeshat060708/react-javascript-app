import { useState } from "react";

function CheckBox() {
    
    const[isChecked, setIsChecked] = useState(false)

    const handleChange = (e)=>{
      setIsChecked(e.target.checked)
    }

    return(
        <div style={{marginTop:"50px",textAlign:"center"}}>
            <h1>Checkbox Practice</h1>
            <label>
            <input
            type="checkbox"
            checked={isChecked}
            onChange={handleChange}/>
            {''} I agree to the term and condition.
            </label>
            <p>Status:{isChecked ? "checked" : "unchecked"}</p>

        </div>
    )
}
export default CheckBox