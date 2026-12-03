import React from 'react'
import './project.css'
import Card from '../Card/Card'

function Projects() {
  return (
    <div id='project' >
      <div className='project-heading'>Project</div>
      
      <div className='slider'>

       <Card title='AI Virtual Assistant'/>
       <Card title='Expense Tracker'/>
       <Card title='E-commerce Website'/>
       <Card title='Live Streming '/>
       <Card title='Team Leader managment'/>
    
      </div>
      
    </div>
  )
}

export default Projects
