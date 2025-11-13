import { useState } from 'react';
import './App.css'
import Button from './components/Button.jsx'
import Cards from './components/Cards.jsx'
function App() {
  const[count,setCount] = useState(0);

  function handleClicked(){
    setCount(count+1);
  }

  return (
    <div>
    <Button handleClick ={handleClicked}
      text="click me">
      <h1>
       count: {count}
      </h1>

      </Button>

      
  { /*   <Cards name=" shivam yadav">  
        <h1>Software dev</h1>
        <p>learning something new</p>
        <p>its time for hustle</p>
      </Cards> */}
    </div>
  )
}

export default App
