import React from 'react'
import Brand from '../assets/images/icon-brand-recognition.svg'
import record from '../assets/images/icon-detailed-records.svg'
import customize from '../assets/images/icon-fully-customizable.svg'
import boost from '../../public/bg-boost-desktop.svg'
const Description = () => {
  return (
   <div className='relative z-10'>
    <div className='bg-gray-100 '>
        <div className='flex flex-col gap-y-3 items-center p-3 '>
            <h1 className='font-extrabold'>Advanced Statistics</h1>
            <p className='text-gray-500'>Track how your links are performing across the web with our advanced statics dashboard</p>
        </div>
        <section className='grid md:grid-cols-3 md:grid-rows-3 gap-y-8 gap-x-4 pt-5 p-3'>
            <div className='relative bg-white p-3 self-start'>
                  <div className='w-[50px] h-[50px] absolute -top-5 bg-blue-950 rounded-[50%] p-3 '>

                    <img src={Brand} className='  object-center  '  alt=""/>
                  </div>
             
                <div className='flex flex-col pt-8 justify-center'>
                    <h1 className='font-bold'>Brand Recoginition</h1>
                    <p className='text-gray-500'>Boost your brand recognition with each click .Generic links don't mean a thing Branded links help install confidence in your constant</p>
                </div>
            </div>
             <div className='relative bg-white p-3 self-center row-span-2'>
                <div className='w-[50px] h-[50px] absolute -top-5 bg-blue-950 p-2 rounded-[50%]' >
                    <img  className='object-center' src={record} alt=""/>
                </div>
                <div className='flex flex-col pt-8 justify-center'>
                    <h1 className='font-bold'>Detailed Records</h1>
                    <p className='text-gray-500'>Gain insights info who is clicking your links .Knowing when and where people engage with your content helps inform better decisions</p>
                </div>
            </div>
             <div className='relative bg-white p-3 row-span-3  self-center'>
                <div className='w-[50px] h-[50px] absolute -top-5 bg-blue-950 rounded-[50%] p-3 ' >
                    <img src={customize}  className='  object-center  ' alt=""/>
                </div>
                <div className='flex flex-col pt-8 justify-center' >
                    <h1 className='font-bold'>Fully Customizable</h1>
                    <p className='text-gray-500'>Improve brand awareness and content discoverability through customizable links supercharging audience engagement</p>
                </div>
            </div>
        </section>
    </div>
       <section className='' >
    
     <div className='relative z-10 bg-[#3B3054] '>
        <img className='object-cover h-[100px] w-[100%]' src={boost} alt="" />
<div className='flex justify-center'>


            <div className='flex  flex-col z-30 gap-y-3  absolute top-1 items-center '>
              <h1 className='font-extrabold text-lg text-white'>Boost your links today</h1>
              <button className='font-semibold p-2 px-5 rounded-4xl bg-cyan-400 text-white '>Get Started </button>
            </div>
            </div>
         </div>
       </section>
       </div> 
  )
}

export default Description