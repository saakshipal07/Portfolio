import React from 'react'
import './contact.css'
// import contimg from '../../assets/contact2.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'




const Contact = () => {

  useGSAP(()=>{
    gsap.from('.head',{
      y:100,
      opacity:0.75,
      duration:0.02,
      scrollTrigger:{
        trigger:".head",
        scroll:'body',
        scrub:1,
      //  markers:true,
        start:"top 80%",
        end:"top 70%"
      },
    })

    gsap.from('.contact-form',{
      y:100,
      opacity:0.1,
      duration:0.4,
      scrollTrigger:{
        trigger:".contact-form",
        scroll:'body',
        scrub:1,
      //  markers:true,
        start:"top 70%",
        end:"top 40%"
      },
    })



    
})
  

   
  return (
    <>
    <div id='contact'> 
       <div className='container'>
        <div className='head'>
          <h1>Contact</h1>
        </div>
        
        <div className='contact-form'>
        
        <form action="https://formspree.io/f/xppralrp" method='Post'>
         
          <input type="text" name='Username' placeholder='Enter your name'  className='text-2xl'/>
           <input type="email" name="Email" id="email"  placeholder='Email' className='text-2xl'/>
          < textarea name="message" id="message" placeholder='Message' className='text-2xl' />
          <input type="submit" value="submit" id='submit' />
        </form>
      </div>
        </div> 
          
         </div>
        
         
         
    </>
  )
}



export default Contact
