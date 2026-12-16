import React from 'react'
// import Dot from 'lucide-react'
import "./aboutindex.css"





function Aboutcard(props) {

  const first=props.para;
 
  return (
    <div>
      <div className=' w-100 h-120  rounded-2xl flex flex-col gap-7 item-center p-5 aboutcard-div '>
        <h2 className='text-3xl text-white'>{props.heading}</h2>
        <div className='flex item-center w-100%  flex-col w-100% '>

          <ul className='text-3xl p-4 text-grey-300 mb-1 flex flex-col text-center justify-center items-center'>
           { Object.values(first).map((ele,idx)=>(
             <li className='text-[25px] text-grey-300 mb-1' key={idx}>• {ele}</li>
           ))
          }
        </ul>
          
        </div>
      </div>
      
    </div>
  )
}

export default Aboutcard
