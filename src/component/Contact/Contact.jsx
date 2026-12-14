import React from 'react'
import './contact.css'
// import contimg from '../../assets/contact2.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'




const Contact = () => {
  useGSAP(()=>{
    gsap.from('.head',{
      y:100,
      opacity:0.5,
      duration:0.2,
      scrollTrigger:{
        trigger:".head",
        scroll:'body',
        scrub:1,
        // markers:true,
        start:"top 80%",
        end:"top 70%"
      },
    })

    // gsap.from('form',{
    //   y:100,
    //   opacity:0.5,
    //   duration:0.1,
    //   // scrollTrigger:{
    //   //   trigger:"form",
    //   //   scroll:'body',
    //   //   scrub:2,
    //   //   // markers:true,
    //   //   start:"top 80%",
    //   //   end:"top 70%"
    //   // },
    // })
})
  

   
  return (
    <>
    <div id='contact' className='w-100% '> 
       <div className='bg'>
        <div className='head'>
          <h1>Contact</h1>
        </div>
        
        <div className='contact-form'>
        
        <form action="https://formspree.io/f/xppralrp" method='Post'>
         
          <input type="text" name='Username' placeholder='Enter your name' />
           <input type="email" name="Email" id="email"  placeholder='Email'/>
          < textarea name="message" id="message" placeholder='Message' />
          <input type="submit" value="submit" id='submit' />
        </form>
      </div>
        </div> 
          
         </div>
        
         
         
    </>
  )
}



export default Contact
