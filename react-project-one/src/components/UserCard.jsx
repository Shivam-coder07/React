import React from 'react'
import "./UserCard.css"
const UserCard = (props) => {
  return (
    <div className='User-Container' style={props.style}>
        <p id='User-Title'>{props.name}</p>
        <img id='User-Image' src={props.image} alt={props.name} />
        <p id='User-Decs'>
            {props.desc}
        </p>
      
    </div>
  )
}

export default UserCard
