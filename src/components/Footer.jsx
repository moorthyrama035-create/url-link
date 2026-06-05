import React from 'react'
import twitter from '../assets/images/icon-twitter.svg'
import pintrest from '../assets/images/icon-pinterest.svg'
import facebook from '../assets/images/icon-facebook.svg'
import insta from '../assets/images/icon-instagram.svg'


const Footer = () => {
  return (
    <div className='bg-[#181128]  pt-3 flex flex-col md:flex-row gap-y-6 md:justify-around p-4'>
        <div className='flex justify-center tracking-widest text-white text-xl font-extrabold '>
           <h1>Shortly</h1>
        </div>
<div className='grid justify-center  md:grid-cols-3 gap-x-7 gap-y-4'>
        <div className='flex flex-col gap-y-3 '>
              <h1 className='text-white font-bold'>Features</h1>
            <div className='text-gray-400  flex flex-col gap-y-2 tracking-wide'>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Link shortening</p>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Branded Links</p>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Analytics</p>
            </div>
        </div>
        <div className='flex flex-col gap-y-3 '>
            <h1 className='text-white font-bold'>Resources</h1>
            <div className='text-gray-400 flex flex-col gap-y-2  tracking-wide'>
              <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Blog</p>
              <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Developers</p>
              <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Support</p>
            </div>
        </div>
        <div className='flex flex-col gap-y-3'>
            <h1 className='text-white font-bold'>Company</h1>
            <div  className='text-gray-400 flex flex-col gap-y-2  tracking-wide'>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >About</p>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Our Team</p>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Careers</p>
                <p className='hover:text-white transition-all duration-300 hover:cursor-pointer'  >Contact</p>
            </div>
        </div>
        </div>
         <div className='flex gap-x-5 items-center justify-center  md:items-start'>
            <img  className='h-[30px] hover:scale-110 hover:cursor-pointer duration-500 transition-all' src={facebook} alt=""/>
            <img className='h-[30px]  hover:scale-110 hover:cursor-pointer duration-500 transition-all' src={twitter} alt=""/>
            <img className='h-[30px]   hover:scale-110 hover:cursor-pointer duration-500 transition-all' src={pintrest} alt=""/>
            <img className='h-[30px]  hover:scale-110 hover:cursor-pointer duration-500 transition-all' src={insta} alt=""/>
        </div>
      
           
    </div>
  )
}

export default Footer