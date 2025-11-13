import React from 'react'

const LogoutButton = ({setLoggedIn}) => {
  return (
    <button onClick={() => setLoggedIn(false)}>
        Logout
    </button>
  )
}

export default LogoutButton
