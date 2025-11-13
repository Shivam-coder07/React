import {useState} from 'react'
import Cards from './component/Cards'
import './App.css'

function App() {
  const[name , setName] = useState(" ");

  return (
   <div>
   <Cards title="card1" name={name}  setName={setName} />
   <Cards  title="card2" name={name}  setName={setName} />
   </div>
  )
}

export default App
