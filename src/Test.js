import {  useState } from "react"

function Test() {
   
     const[searchItems,setSearchItems]= useState("")
     const items = [
        'Apple',
        'Banana',
        'Orange',
        'Grapes',
        'Mango',
        'Pineapple',
        'Strawberry',
      ];
      const filteredItems = items.filter((item)=>
        item.toLowerCase().includes(searchItems.toLowerCase())
    )
    return(
        <div>
            <h2>Search filter</h2>
            <input type="text"   value={searchItems}
            placeholder="Search here"
            onChange={(e)=>setSearchItems(e.target.value)}/>
            <ul style={{listStyle:"none", padding:"0",marginTop:"20px"}}>
                {filteredItems.length>0 ?(
                    filteredItems.map((item,index)=>
                        <li key={index} style={{margin:"5px,0"}}>{item}</li>
                    )
                ): (
                    <li>No result found</li>
                )}
            </ul>
        </div>
    )

}
export default Test