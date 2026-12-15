import React, { use } from 'react'
import profileimg from "../../assets/profileimg.jpg"
import Typewriter from 'typewriter-effect';
import "./Home.css"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap'
// import FontAwesomeIcon from "@fortawesome/react-fontawesome"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin ,faInstagram} from '@fortawesome/free-brands-svg-icons';




// import 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.css'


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
      <div className="lefthome ">
        <div className="details ">
          <div className="detail-text1 text-5xl ">Hello! <span  className='text-2xl'>I'm</span></div>
          <div className="detail-text2 text-6xl ">Sakshi Pal  </div>
          <div className="detail-text3 text-5xl ">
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
          <button className='hire-btn'>
            <a href="/CV.pdf" download="CV.pdf">Download CV</a>
            </button>
             <div className='mt-5 flex gap-2 media text-center   '>
              <a href="https://github.com/saakshipal07">
                    <FontAwesomeIcon icon={faGithub} className='text-4xl'/>
              </a>
              <a href="https://www.linkedin.com/in/sakshi-pal-705312251">
                 <FontAwesomeIcon icon={faLinkedin} className='text-4xl'/>
              </a>
              <a href="https://www.instagram.com/sakshipal_28?fqnt=NzB4Y2c2OG9oeTRl">
                <FontAwesomeIcon icon={faInstagram} className='text-4xl' />
              </a>
               
            </div>
        </div>
      </div>

      <div className="righthome ">

              <img src={profileimg} alt="Profile"/>

      </div>
      
    </div>
  )
}

export default Home
