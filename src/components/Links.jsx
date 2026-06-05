import React, { useState } from 'react'
import { HiClipboardCopy } from "react-icons/hi";

const Links = (props) => {
let {url} =props
let [currentid,setcurrentid]=useState(null)
 
return (
    <div>
    {
      url.map((items,index)=>{
              
            return(
               <div key={items.id} className='flex justify-around'>
                  <h1>{items.url}</h1>
                  <button onClick={()=>{
                       navigator.clipboard.writeText(items.url)
                       setcurrentid(items.id)
                      setTimeout(()=>
    {
      setcurrentid(null)
  },2000)
    handlecopy()
                  }}><HiClipboardCopy className='text-3xl hover:cursor-pointer active:scale-95' /> {currentid===index ? "copied" :"copy"}</button>
               </div>
            )
      })
      
    }     
    </div>
  )
}

export default Links