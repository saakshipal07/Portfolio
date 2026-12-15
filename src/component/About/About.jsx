import React, { useState } from 'react'
import './about.css'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/all'
import {ScrollTrigger} from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)
import Aboutcard from '../AboutCard/Aboutcard'

function About() {
  const [activeIndex,setActiveIndex]=useState();
  // let split = SplitText.create(".split", { type: "words, chars" });
  useGSAP(()=>{
    let split = SplitText.create(".split", { type: "words, lines",mask: "words" }
     
    );

    gsap.from('.Aboutmain',{
      y:100,
      opacity:0.4,
      duration:1,
      scrollTrigger:{
        trigger:".Aboutmain",
        scroll:'body',
        scrub:1,
        // markers:true,
       start:"top 20% ",
        end:"top 75%"
       
      },


  })
   gsap.from(split.lines, {
  duration: 0.2, 
  y: 100,         // animate from 100px below
  autoAlpha:0,   // fade in from opacity: 0 and visibility: hidden
  stagger: 0.2,  // 0.05 seconds between each
  scrollTrigger:{
        trigger:".split",
        scroll:'body',
        scrub:1,
        //  markers:true,
        start: "top 80%",
        end: "top 50%"
        
      },
  });
 gsap.from('.context',{
      y:100,
      opacity:0.2,
      duration:0.5,
      
      scrollTrigger:{
        trigger:".context",
        scroll:'body',
        scrub:1,
        // markers:true,
        start:"top 45%",
        end:"top 80%"
      },
})


  })


const d=[
  {
    li1:'Build responsive and user-friendly web applications.',
    li2:'Develop interactive interfaces using React.js.',
    li3:'Create dynamic experiences using JavaScript.',  
    li4:'Continuously learn and explore modern web technologies.',
  },
{
    li1:'Exploring modern UI aesthetics and design concepts.',
    li2:'Bringing simplicity and creativity together.',
    li3:'Exploring the creative side of frontend development.',  
    li4:'Blending creativity with technology and design.',
    
},{
  li1:"Frontend: HTML5, CSS3, JavaScript.",
  li2:"Library: React.js.",
  li3:"Styling: Tailwind CSS.",
  li4:"Version Control: Git & GitHub.",
  li5:"VS Code, Chrome DevTools",
  li6:"DOM Manipulation, Responsive Design, React Hooks"
}
]


  
  return (
    <div id='about'   >
      <div className=' px-8  flex flex-col justify-center item-center text-center Aboutmain  '>
        <h2 className='text-5xl text-white py-8'>About Me</h2>
        <div className='flex justify-center item-center text-center '>
           <h2 className='text-center text-[26px] text-white split leading-10 max-w-6xl  p-5 '>
            I'm an Information Technology graduate with a keen interest in frontend development. I enjoy building responsive web interfaces and interactive applications using HTML, CSS, JavaScript, React.js, and Tailwind CSS. I believe in learning through hands-on projects, experimenting with new ideas, and continuously improving my development skills.
             </h2>

        </div>
       
        <div className= 'w-24 h-24 p-2 rounded-full text-center mx-40 mt-10 beat-Fade'>
          <div className= 'w-19 h-19 px-0.5 py-0.2 rounded-full text-center beat-Fade2 ' > 

            <button className= 'w-17 h-17 text-xl rounded-full text-center text-gray-100 resume-btn' >
               <a href="/CV.pdf" download="CV.pdf">Resume</a></button>
           
            </div>
         
         </div>
      
        
        
      </div>
    
      <div className='about-card' >
          <div className= ' flex justify-center gap-5  context'>
            <Aboutcard heading='Development' para={d[0]}/>
            <Aboutcard heading="Illustration" para={d[1]}/>
            <Aboutcard heading="My Toolkit" para={d[2]}/>
            </div>
{/* 
            <div className='dots flex item-center justify-center p-2'>
              
              {[0,1,2].map((index)=>(
                  <span 
                  key={index}
                  className={activeIndex === index ? "activedot": "dot"}/>
                ))
              }
              </div> */}
      </div>
          

    </div>
        
      
      
            )
  
          }

export default About
