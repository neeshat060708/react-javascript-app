import { useState } from "react";

function Dropdown() {
     const [isopen,setIsOpen] = useState(false)
     const[selectitems,setSelectItems] = useState(null)

     const items = ["Bangladesh","India", "china", "USA"]

     const handleSelect = (item)=>{
        setSelectItems(item)
        setIsOpen(false)
     }

     return(
        <div>
            <button onClick={() => setIsOpen(!isopen)}>
                { selectitems? `selected: ${selectitems}` :"Select Country"}</button>
            {isopen && (
                <ul>
                    {items.map((item,index)=>
                    <li key={index}
                     onClick={()=>handleSelect(item)}
                     style={{cursor:"pointer", padding:"5px 0"}}>
                        {item}
                        </li>
                    )}
                </ul>
            )}
        </div>
     )
}
export default Dropdown