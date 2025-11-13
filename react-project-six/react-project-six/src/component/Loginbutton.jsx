import React from 'react'

const Loginbutton = ({setLoggedIn}) => {
  return (
    <button onClick={()=> setLoggedIn(true)}>
        Login
    </button>
  )
}

export default Loginbutton
