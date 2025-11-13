import React from 'react'

const Cards = (props) => {
  return (
    <div>
      <input type="text"  onChange={(e)=> props.setName(e.target.value)}       />
      <p>name of person : {props.title}    {props.name}</p>
    </div>
  )
}

export default Cards
