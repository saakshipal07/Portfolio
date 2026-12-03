import React from 'react'
import './card.css'

const Card = ({title,img}) => {
  return (
    <div className='card-div'>
      <h1>{title}</h1>
      <div className='cardhover'>
        <img src={img}alt="" />
      </div>
      <div className='glow'>
        
      </div>

      
    </div>
  )
}

export default Card
