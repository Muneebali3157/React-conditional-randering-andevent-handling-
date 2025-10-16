import React,{ useState } from 'react'

const Event3 = ()=> {
  const [email, setemail] = useState("");

  function handlsubmit(e){
    e.preventDefault;

    alert("submited "+email)
  }

    
    return(

        <div>
          <form onSubmit={handlsubmit}>
            <input type="email" 
            placeholder='enter email' 
            onChange={(e)=>setemail(e.target.value)}/>
            <button>submit</button>
          </form>
        </div>

    )}


export default Event3;