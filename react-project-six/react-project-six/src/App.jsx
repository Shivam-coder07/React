import { useState } from 'react'
import './App.css'
import LogoutButton from './component/LogoutButton';
import Loginbutton from './component/Loginbutton';

function App() {
const [isLoggedIn , setLoggedIn]= useState(false);  

  if(isLoggedIn){
    return (
      <LogoutButton   setLoggedIn={setLoggedIn}/>
    )
    
  }
  else{
    return (
      <Loginbutton setLoggedIn={setLoggedIn}/>
    )
    
  }
}

export default App
