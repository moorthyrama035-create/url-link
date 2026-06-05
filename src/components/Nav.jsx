import React, { useState } from 'react'
import { MdMenu } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
const Nav = () => {
    let [nav,setnav]=useState(false)
  return (
    <div className='relative z-50'>
    <div className='flex justify-between md:justify-around p-3 items-center  fixed w-full bg-white'>
         <div>
          <h1 className='text-2xl tracking-wider font-semibold font-serif'> Shortly</h1>
          </div>
        <div className='md:block hidden'>
         <ul className='flex gap-x-4 mr-10 text-gray-500  '>
            <li className='hover:text-black transition-colors duration-400'><a href="">Features</a></li>
            <li className='hover:text-black transition-colors duration-400'><a href="">Pricing</a></li>
            <li className='hover:text-black transition-colors duration-400'><a href="">Resources</a></li>
        </ul>
       </div> 
       <div className='hidden md:block'>
         <button className='bg-blue-500 hover:cursor-pointer rounded-4xl p-1 px-3 text-white'>Login</button>
        </div> 
        <div className='md:hidden'>
           <button className='hover:cursor-pointer' onClick={()=>{
                if(nav){
                    setnav(false) 
                }else{
                     setnav(true)
                }
           }}>
           { nav ? <IoMdClose className='text-2xl' />  :<MdMenu className='text-3xl'/>  }</button> 
        </div> 
    </div>
       <section className={ `flex fixed top-14 transition-all duration-600 ${nav ? "translate-x-0":"-translate-x-full"} ease-in-out fixed w-full flex-col gap-y-5   items-center bg-blue-950 p-3 `}>
          <ul className='flex gap-y-3  flex-col text-white '>
            <li className='hover:text-gray-300 transition-colors duration-400'><a href="">Features</a></li>
            <li className='hover:text-gray-300 transition-colors duration-400'><a href="">Pricing</a></li>
            <li className='hover:text-gray-300 transition-colors duration-400'><a href="">Resources</a></li>
        </ul>
          <div >
             <button className='bg-blue-500 hover:cursor-pointer rounded-4xl p-1 px-10 text-xl font-medium text-white'>Login</button>
          </div>
       </section>
     </div>
     
  )
}

export default Nav