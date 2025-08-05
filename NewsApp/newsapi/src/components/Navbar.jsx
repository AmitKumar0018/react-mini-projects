import React from 'react'

const Navbar = ({setCategory}) => {
  return (
    
        <div className="flex items-center justify-around bg-gray-800 text-white px-6 py-5">
  <div className="text-3xl font-bold prata-regular">fiND NEws</div>
  <div className="space-x-4">
    <a onClick={()=>setCategory('general')}  className="hover:text-gray-200 cursor-pointer">HOME</a>
    <a onClick={()=>setCategory('technology')} className="hover:text-gray-200 cursor-pointer">TECHNOLOGY</a>
    <a  onClick={()=>setCategory('health')} className="hover:text-gray-200 cursor-pointer">HEALTH</a>
    <a onClick={()=>setCategory('sports')} className="hover:text-gray-200 cursor-pointer">SPORTS</a>
    <a onClick={()=>setCategory('entertainment')} className="hover:text-gray-200 cursor-pointer">ENTERTAINMENT</a>
    <a onClick={()=>setCategory('business')} className="hover:text-gray-200 cursor-pointer">BUSSINES</a>
  </div>
</div>

    
  )
}

export default Navbar