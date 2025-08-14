import React from 'react'
import {quotes} from '../assets'

const FeedbackCard = ({content,name,title,img}) => {
  return (
    <div className='flex justify-between flex-col py-12 rounded-[20px] px-10 max-w-[370px] md:mr-10 sm:mr-5 mr-0 my-5 feedback-card '>
      <img src={quotes} alt="icon" className='w-[42px] h-[27px] object-contain' />
      <p className='text-[18px] font-poppins font-normal leading-[32px] my-10 text-white '> {content} </p>
      <div className='flex flex-row '>
        <img src={img} alt="founder-img" className='rounded-full w-[46px] h-[46px]'/>
        <div className='flex flex-col ml-4'>
          <h4 className='text-[20px] font-poppins font-semibold leading-[32px] text-white '> {name} </h4>
          <p className='text-[16px] font-poppins font-normal leading-[24px]  text-dimWhite '> {title} </p>
        </div>
      </div>  
    </div>
  )
}

export default FeedbackCard