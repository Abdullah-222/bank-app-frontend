import React, { useState } from 'react'
import {close,logo ,menu} from '../assets'
import {navLinks} from '../constants'

const Navbar = () => {
  const [toggle, settoggle] = useState(false)
  return (
    <nav className='w-full py-6 flex items-center justify-between navbar '>
      <a href='#home'><img src={logo} alt="hoobank" className='h-8 w-32' /></a>
      <ul className='list-none sm:flex hidden items-center justify-end flex-1'>
        {navLinks.map((nav,index)=>(
          <li
          key={nav.id}
          className={`font-poppins font-normal cursor-pointer text-[16px] ${index===navLinks.length-1?'mr-0':'mr-10'} text-white mr-10 `}>
            <a href={`#${nav.id}`} >
              {nav.title}

            </a>
          
          </li>
        ))}
      </ul>
      <div className='sm:hidden flex flex-1 items-center justify-end'>
        <img src={toggle ? close :menu} alt="menu" className='w-7 h-7 object-contain'
        onClick={()=>{settoggle((prev)=>!prev)}}
        />
      <div className={`${toggle?'flex':'hidden'} p-6 bg-black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] rounded-xl sidebar w-6`}>
      <ul className='list-none flex flex-col items-center justify-end flex-1 '>
        {navLinks.map((nav,index)=>(
          <li
          key={nav.id}
          className={`font-poppins font-normal cursor-pointer text-[16px] text-center ml-2 ${index===navLinks.length-1?'mr-0':'mb-4'} text-white mr-10 `}>
            <a href={`#${nav.id}`} >
              {nav.title}

            </a>
          
          </li>
        ))}
      </ul>
      </div>
      </div>
    </nav>
  )
}

export default Navbar