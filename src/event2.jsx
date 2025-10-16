import React,{ useState } from 'react'

const Event2 = ()=> {
  const [name, setName] = useState("");

        function handlChange(e){
    setName (e.target.value)
  }
    return(

        <div>
            <input type="text"
             value={name} 
             onChange={handlChange}
             placeholder='enter name' />
             <p>hello , {name || "puppil"}</p>
        </div>

    )}


export default Event2;