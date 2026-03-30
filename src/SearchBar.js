import { useState } from "react";

function SearchFilter() {
    const[searchItem, setSearchItem] =useState('')

    const items = [
        'Apple',
        'Banana',
        'Orange',
        'Grapes',
        'Mango',
        'Pineapple',
        'Strawberry',
      ];

      const filteredItems = items.filter(item =>
       item.toLowerCase().includes(searchItem.toLowerCase())
      )
      return(
        <div style={{textAlign:"center",marginTop:"40px"}}>
            <h2>Search Filter</h2>
            <input
            type="text"
            value={searchItem}
            placeholder="search here"
            onChange={(e)=>setSearchItem(e.target.value)}/>
            <ul style={{listStyle:"none",padding:"0",marginTop:"20px"}}>
                {filteredItems.length > 0 ?(
                    filteredItems.map((item,index) =>(
                        <li key={index} style={{margin:"5px,0"}}>{item}</li>
                    ))
                 ) :(
                        <li>No result found </li>
                    
                )} 
            </ul>
        </div>
      )
}
export default SearchFilter