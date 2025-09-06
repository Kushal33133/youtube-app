import React, { useEffect } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage } from '../utils/chatSlice'
import {generateRandomName, makeRandomMesaage} from '../utils/helper'

import { useState } from 'react'


const LiveChat = () => {


    const dispatch = useDispatch()

     const [liveMessages, setLiveMessage] = useState("");

    const chatMessages = useSelector((store=>store.chat.messages))

    useEffect(()=>{
   const  i =  setInterval(()=>{
    //API polling
    dispatch(addMessage({
        name:generateRandomName(),
        message:makeRandomMesaage(20)
    }))

    },5000);
    return () => clearInterval(i);
},[])

  return (
    <>
    <div className='w-full h-[500px] ml-2 p-2 border border-black rounded-lg overflow-y-scroll flex flex-col-reverse' >
       <div>
        { chatMessages.map((c,i)=><ChatMessage key={i} name={c.name} message={c.message}/>)        }

       </div>
    </div>
       <div>
        <form onSubmit={(e)=>{
          e.preventDefault();
          console.log("form submitted", liveMessages)
          dispatch(addMessage({
            name:"Kushall",
            message:liveMessages
          }))
        }}>
        <input className='w-full p-2 border border-gray-400 rounded-lg' type="text" placeholder='Type your message here...' 
         value = {liveMessages} onChange={(e)=> setLiveMessage(e.target.value)}
         />
        <button className='p-2 bg-green-400 rounded-md'>Submit</button>
         </form>
       </div>
           </>

  )
}

export default LiveChat