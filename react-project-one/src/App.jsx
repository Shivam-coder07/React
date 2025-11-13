import UserCard from "./components/UserCard"
import pic1 from"./assets/pic1.jpg"
import pic2 from"./assets/pic2.jpg"
import shivam from"./assets/shivam.jpg"


function App() {

  return (
    <div className="container">
    <UserCard name="Shivam Yadav" desc="desc1" pimage={shivam} style={{"border-radius":"10px"}} />
    <UserCard name="Zohad" desc="desc2" pimage={pic1} style={{"border-radius":"10px"}} />
    <UserCard name="Vishnu" desc="desc3" pimage={pic2} style={{"border-radius":"10px"}} />
    </div>
  )
}

export default App
