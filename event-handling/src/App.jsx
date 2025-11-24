import './App.css'

function App() {


  function handleClick(){
   alert("I am clicked");
  }


  function handleMouse(){
    alert("para k upar mouse");
  }

  return (
    <div>

    <p onMouseOver={handleMouse} style={{text:"red" ,border:"1px solid red"} }>
      this is new para
    </p>

       <button onClick={handleClick}> click me</button>
    </div>
  )
}

export default App
