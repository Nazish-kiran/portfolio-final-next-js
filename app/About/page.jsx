'use client'

import React from 'react'
import { motion } from "motion/react"

const page = () => {
  return (
 <>
 <div className='w-full h-screen flex items-center justify-center'>

 <motion.ul initial={{ scale: 5 }} style={box} animate={{ rotate: 360, scale:1 }} transition={{duration: 2}} whileHover={{ scale: 3 }}
  whileTap={{ scale: 0.95 }} magnet />
 </div>
 </>
  )
 
}
const box = {
    width: 100,
    height: 100,
    backgroundColor: "#ff0088",
    borderRadius: 5,
}
export default page