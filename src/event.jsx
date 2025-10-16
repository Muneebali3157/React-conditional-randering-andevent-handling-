import React,{ useState } from 'react'

const Event = ()=> {
  const [count, setCount] = useState(0);

     function handleClick() {
    setCount(prev => prev + 1);
  
}
    return(

        <div>
            <h3>count : {count}</h3>
            <button onClick={handleClick}> click me</button>

        </div>
    )}


export default Event;