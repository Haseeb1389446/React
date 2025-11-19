import React, { useState } from 'react'

function Form() {
    const [uname, SetName] = useState('');
    const [uemail, SetEmail] = useState('');
    const [selectedColor, SetColor] = useState(null);

    function SubmitData(event){
        event.preventDefault();
        console.log(uname);
        console.log(uemail);
    }

  return (
    <>
    <div style={{backgroundColor: `${selectedColor}`}}>
    <h2>The Name is : {uname}</h2>
    <h2>The Name is : {uemail}</h2>
    <br/>
    <input type='color' onChange={(e)=>{SetColor(e.target.value)}} />
    <br/>

    <form onSubmit={SubmitData}>
        <input onChange={(e)=>{SetName(e.target.value)}} />
        <input onChange={(e)=>{SetEmail(e.target.value)}} />
        <input type='submit' />
    </form>
    </div>
    
    </>
  )
}

export default Form