import React,{ useState } from 'react'
import './Count.css'
const Count = () => {
    const[counter ,setCounter] = useState(0);
  return (
    <div className='count-container'>
      <p id='para'>Ypu have clicked {counter} times</p>
      <button id='btn' onClick={()=>{ setCounter(counter +1)}}>Click me</button>
    </div>
  )
}

export default Count
