import React, { useState } from 'react'
import './card.css'
// import imgs from '../../assets/contact.jpg'




const Card = ({props}) => {
  console.log(props)
  
  
  return (
    <div className='card-div   ' >
      <div className='heading '>
     <h1 className='text-4xl text-white' >{props.title}</h1>
      </div>
     
      <div className='Project-img '>
        <div className='img-div '>
           <img src={props.projectImg} alt=""  />
        </div>
       
        <div className='Projectdescription text-gray-50   '> {props.projectDescription}
        {/* Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto eaque dignissimos rerum dolorem accusantium libero temporibus labore maxime quibusdam deleniti nemo reiciendis in alias distinctio aliquam, doloribus magnam minima. Eveniet? */}
      </div>
      </div>
     
    

      
    </div>
  )
}

export default Card
