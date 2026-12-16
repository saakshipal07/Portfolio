import React from 'react'
import './project.css'
import Card from '../Card/Card'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import{Link} from "react-scroll"
import imgs from '../../assets/Expense.png'
import imgs2 from '../../assets/Portfolio.png'


function Projects() {

  useGSAP(()=>{
    gsap.from('.project-heading',{
      y:100,
      opacity:0.5,
      duration:0.2,
      scrollTrigger:{
        trigger:".project-heading",
        scroll:'body',
        scrub:1,
        // markers:true,
        start:"top 80%",
        end:"top 70%"
      },
    })
  gsap.from('.slider ',{
      y:100,
      opacity:0.5,
      duration:1,
      // stagger:1,
      scrollTrigger:{
        trigger:".slider ",
        scroll:'body',
        scrub:1,
        // markers:true,
        start:"top 60%",
        end:"top 75%"
        
      },
  })
   gsap.from('form ',{
      y:100,
      opacity:0,
      duration:0.2,
      stagger:1,
      scrollTrigger:{
        trigger:".slider ",
        scroll:'body',
        scrub:1,
        // markers:true,
        start:"top 80%",
        end:"top 65%"
        
      },
  })
  
  
})

const carddata=[
  {
    link:"https://budget-trace.netlify.app/",
    title:"Budget Tracker",
    projectImg:imgs,
    projectDescription:"A smart expense tracker designed to simplify financial management through seamless expense tracking, category-wise organization, and insightful data visualization ."
}
,
{
    link:"https://portfolio-v2-sakshi.netlify.app/",
    title:" Personal Portfolio",
    projectImg:imgs2,
    projectDescription:" A modern personal portfolio that represents my journey as a frontend developer, highlighting my technical skills, creative ideas, and development projects through an engaging and interactive user experience"
},

]
  return (
    <div id='project' >
      <div className='project-heading'>Projects</div>
      
      <div className='slider'>
        {
          carddata.map((ele,idx)=>(
           
            <a href={ele.link} key={idx} >
        <div className='hover:text-green-100 '>
           <Card props={carddata[idx]} />
          </div>
          </a>

          ))
        }

      </div>
      
    </div>
  )
}

export default Projects

 