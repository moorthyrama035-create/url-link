import React, { useEffect, useState } from 'react'
import {useForm} from 'react-hook-form'
import Features from './Features';
import Links from './Links';
import * as yup from 'yup'
import {yupResolver} from '@hookform/resolvers/yup'
const Input = () => {
 let [click,setclick]=useState(false)
  let [arr,setarr]=useState([])
  let schema=yup.object().shape({
     url:yup.string().required("Please add a link ").matches(/^https?:\/\/.+/,"url must be start with http://")
  })

  let  {register,handleSubmit,formState:{errors},reset} =useForm({
       resolver:yupResolver(schema)
  })
  let [url,seturl]=useState("")

  let [err,seterr]=useState("")
  let [loading,setloading]=useState(true)
async function handledata(value) {

  try{
     let res=await fetch(`https://tinyurl.com/api-create.php?url=${value.url}`)
     if(res.ok){
       let data=await res.text()
       seturl(data)
       setarr([...arr,{url:data,id:arr.length}])
     }
     else{
        throw new Error("url something mistake")
     }
  }
  catch(err){
      seterr(err.message)
     
  }
  finally{
     setloading(false)
  }
     reset({
                   url:""
                })
}
  return (
   <div>
    <div  className='m-4 p-3 bg-purple-400'>
     <form onSubmit={handleSubmit(handledata)} className='grid items-center '>
        <div className='flex text-xl md:p-3  md:flex-row flex-col md:gap-x-3 gap-y-3 '>

            <input className={`focus:outline basis-[70%] ${errors.url?.message ? "outline-red-500 outline-2" : "outline-black"  } bg-white p-1   rounded-lg`}
          placeholder='Shortern a link here' type="text" {...register("url")}  />
             {
                errors && <p className='text-red-600 font-mono tracking-tight font-medium -mt-2 md:hidden'>{errors.url?.message}</p>
             }
             <button onClick={()=>{
                     setclick(false)
             
             }} type='submit' className='bg-cyan-500 basis-[30%] hover:cursor-pointer hover:bg-cyan-400 transition-all duration-500  text-white p-1 px-4 rounded-lg font-serif'>Shortern it!</button>
        </div>
        {
          errors && <p className='text-red-600 lg:-mt-8 font-serif text-lg px-5 -mt-3 hidden md:block'>{errors.url?.message}</p>
        }
       </form>
     </div>
      <Links url={arr} click={click} update={setclick}></Links>
     </div> 
  )
}
export default Input
