import React from 'react'
import{Link} from "react-scroll"
import  "./nav.css"
import { useRef } from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'

const Nav = () => {

  const menuRef = useRef(null);
  const hamRef = useRef(null);
  useGSAP(()=>{
    let tl=gsap.timeline()
    tl.from("nav h1",{
      y:-100,
      duration:0.5,
      opacity:0
    })
    tl.from("nav ul li",{
      x:100,
      duration:0.5,
      opacity:0,
      // stagger:1
    })

  })

  return (
    
   <nav className='px-15 py-2 bg-gray-500  m-2 flex items-center justify-between top-0 right-0 left-0 '>
    <h1 className='text-4xl font-bold bg-linear-to-r from-blue-500 to-white bg-clip-text text-transparent '>Portfolio</h1>
    <ul className='flex text-2xl justify-evenly items-center gap-5  desktopmenu'>
      <Link to="home" activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100   '>Home</li></Link>
      <Link to="about" activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100 '>About</li></Link>
      <Link to="project"  activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100 '>Project</li></Link>
      <Link to="contact" activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100 '>Contact</li></Link>


     
      
      
    </ul>


    {/* hamburger menu */}

    <div className='hamburger-menu flex flex-col justify-center items-center gap-1.5 w-100vw ' ref={hamRef} onClick={()=>{
     menuRef.current.classList.toggle('activemobilemenu');
     hamRef.current.classList.toggle('activeham');

    }}>
      <div className='line-1 w-7.5 h-[2.5px] bg-white'></div>
      <div className='line-2 w-7.5 h-[2.5px] bg-white'></div>
      <div className='line-3 w-7.5 h-[2.5px] bg-white'></div>
    </div>
    <ul className='flex text-2xl justify-evenly items-center gap-5  mobilemenu' ref={menuRef}>   
      <Link to="home" activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100   '>Home</li></Link>
      <Link to="about" activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100 '>About</li></Link>
      <Link to="project"  activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100 '>Project</li></Link>
      <Link to="contact" activeClass='active' smooth={true} duration={500} spy={true}><li className='hover:text-green-100 '>Contact</li></Link>


     
      
      
    </ul>

   </nav>

  )
}

export default Nav
