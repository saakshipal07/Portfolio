import React from 'react'
// import Dot from 'lucide-react'



function Aboutcard(props) {
  // console.log(props)
  // console.log("data",props.para)
  const first=props.para;
  // console.log(first.li1)

//   const handelscroll=(sc)=>{
//   console.log(sc)


// }
 
  return (
    <div>
      <div className=' w-80 h-90 bg-gray-700 rounded-2xl flex flex-col gap-5 item-center p-2 '>
        <h2 className='text-3xl text-white'>{props.heading}</h2>
        <div className='flex item-center w-100%  flex-col w-100% p-0'>

          <ol className='text-xl text-grey-300 mb-1 flex flex-col text-center justify-center items-center'>
           { Object.values(first).map((ele)=>(
            
             <li className='text-xl text-grey-300 mb-1'>• {ele}</li>
           ))
          }
        </ol>
          
        </div>
      </div>
      
    </div>
  )
}

export default Aboutcard
