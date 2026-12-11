import React, { use } from 'react'
import profileimg from "../../assets/profileimg.jpg"
import Typewriter from 'typewriter-effect';
import "./Home.css"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap'



const Home = () => {

  
    useGSAP(()=>{

      gsap.from('.lefthome',{
      x:-100,
      duration:2,
      opacity:0
    })
    gsap.from(".detail-text1",{
      y:80,
      duration:2,
      opacity:0
    })
    gsap.from(".detail-text2",{
      y:80,
      duration:2,
      opacity:0
    })
    gsap.from('.righthome',{
     x:80,
     duration:2,
     opacity:0

    })
    
})

  return (
    <div id='home' >
      <div className="lefthome">
        <div className="details">
          <div className="detail-text1">i'm</div>
          <div className="detail-text2 ">Sakshi Pal  </div>
          <div className="detail-text3">
            <Typewriter
              options={{
                strings: ["Web developer", "React developer", "Frontend developer"],
                speed: 50,
                deleteSpeed:150,
                delay:100,
              loop: true,
              autoStart: true,
              }}    />

          </div>
          <button className='hire-btn'>Hire me</button>
        </div>
      </div>

      <div className="righthome ">
          

              <img src={profileimg} alt="Profile"/>
         
        
      </div>
      
    </div>
  )
}

export default Home
