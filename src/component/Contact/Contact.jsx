import React from 'react'
import './contact.css'
import contimg from '../../assets/contact2.png'





const Contact = () => {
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
