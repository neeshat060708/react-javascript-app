import { useState } from "react";

 function Counter() {
    const [count,setCount] = useState(0)

    const Increment = () =>{setCount(prevCount => prevCount + 1)}
    const decrement = ()=>{ setCount(prevCount => prevCount -1 )}
    const reset = ()=>setCount(0)
       
    
    

    return (
        <div>
            <p>Count:{count}</p>
            <button onClick={Increment} > Increment</button>
            <button onClick={decrement} > Decrement</button>
            <button onClick={reset}> Reset</button>
            
        </div>
    )
}
export default Counter