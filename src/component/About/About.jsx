import React from 'react'
import './about.css'
import Card from '../Card/Card'
import cardimg1 from "../../assets/mern img.png"
import cardimg2 from "../../assets/cardimg1.jpg"

const About = () => {
  return (
    <div id='about' className='w-100% h-100%  '>
      <div className='leftabout'>
        <div className='leftAbout-timeline'>
          <div className='circle'></div>
        <div className='line'></div>
         <div className='circle'></div>
        <div className='line'></div>
         <div className='circle'></div>
      </div>
      <div className='leftAbout-details'>
        <div className='leftAbout-personalDetails context'>
          <h2>Personal Details</h2>
          <ul>
            <li><span>Name:</span> John Doe</li>
            <li><span>Email:</span> john.doe@example.com</li>
            <li><span>Phone:</span> +1 234 567 890</li>   
            <li><span>Age:</span>23</li>
          </ul>
        </div>
        <div className='leftAbout-EducationDetails context'>
          <h2>Education Details</h2>
          <ul>
            <li><span>Name:</span> John Doe</li>
            <li><span>Email:</span> john.doe@example.com</li>
            <li><span>Phone:</span> +1 234 567 890</li>   
            <li><span>Age:</span>23</li>
          </ul>
        </div>
        <div className='leftAbout-SkillsDetails context'>
          <h2>Skills Details</h2>
          <ul>
            <li><span>Name:</span> John Doe</li>
            <li><span>Email:</span> john.doe@example.com</li>
            <li><span>Phone:</span> +1 234 567 890</li>   
            <li><span>Age:</span>23</li>
          </ul>
        </div>
      </div>
        </div>
        <div className='rightabout'>
          <Card title='Mern Stack Developer' img={cardimg1}/>
          <Card title='web Developer' img={cardimg2} />
          <Card title='fronted Developer' img={cardimg1}/>

        </div>
        
      
      
    </div>
  )
}

export default About
