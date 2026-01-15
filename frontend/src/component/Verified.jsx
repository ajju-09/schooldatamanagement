import React from 'react'
import { MdVerified } from "react-icons/md";

const Verified = () => {
  return (
    <div className='flex items-center border-2 rounded-xl border-green-500 text-green-500 font-bold'>
        <p className='px-1 ml-3'><MdVerified /></p>
        <p className='text-xs'>active</p>
    </div>
  )
}

export default Verified