import React from 'react'
import Left from './Left'
import ImgContent from './ImgContent'
import Right from './Right'

const Page1Content = () => {
  return (
    <div className='flex justify-between my-1 mx-7'>
      <Left />
      <Right/>
    </div>
  )
}

export default Page1Content
