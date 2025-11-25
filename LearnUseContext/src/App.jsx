import { createContext, useState } from 'react'
import './App.css'
import ChildA from './component/ChildA'



// st-1  create context
//const UserContext = createContext();

// st-2 wrap all the child inside a provider
// st-3 pass value
// st-4 cosumer k andar jake consume krlo


const ThemeContext = createContext();

function App() {
//const [user, setUser] = useState({name:"shivam"});
const [theme , setTheme] = useState('light');

  return (
      <ThemeContext.Provider value={{theme,setTheme}}>
        <div id="container" style={{backgroundColor:theme==='light'?"beige":"black"}}>  
          <ChildA/>
        </div>
      </ThemeContext.Provider>






    // <div>
    //  <UserContext.Provider value={user}>
    //    <ChildA/>
    //   </UserContext.Provider>
    // </div>
  )
}

export default App
//export {UserContext}
export {ThemeContext}
