import React, {useState} from "react";

function Counter(){
     const[count,setCount]=useState(0);
     return (
        <div style={{textAlign:'center',marginTop:'50px'}}>
            <h1>Welcome to our counter App</h1>
            <h3>Our Current Value <strong>{count}</strong></h3>
            <button onClick={()=>
              setCount(count+1)}>Increment</button>
             <button onClick={() =>
                setCount(count-1)}>Decrement</button>
            <button onClick={()=>
                setCount(0)}>Refresh</button>    
        </div>
     );
}
export default Counter;