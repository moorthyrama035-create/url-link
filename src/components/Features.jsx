import React from 'react'
import working from "../assets/images/illustration-working.svg"
const Features = () => {
  return (
    <div className='pt-15 p-4 lg:flex items-center gap-x-5 '>
        <div className='order-2 md:flex justify-center'>
            <img src={working} alt=""/>
        </div>
        <div className='order-1 pt-4 flex flex-col gap-y-4 items-center'>
            <h1 className='font-extrabold text-lg'>More than just shorter links</h1>
            <p className='text-gray-500 font-medium'>Build your brand's recognition and get detailed insight on how your links are performing</p>
            <button className='bg-cyan-500 p-2 px-5 rounded-4xl font-bold text-white '>Get Started</button>
        </div>
    </div>
  )
}

export default Features