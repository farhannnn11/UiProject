import React from 'react'
import ImgContent from './ImgContent'

const Right = () => {

  return (
    <div className='flex gap-4.5'>
      <ImgContent img="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29tZW58ZW58MHx8MHx8fDA%3D" clr = "blue" para="" btnCont = "Satisfied" />
      <ImgContent img="https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" clr = "red" para="" btnCont = "Undeserved"/>
      <ImgContent img="https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" clr = "yellow" para="" btnCont = "Underbanked"/>
    </div>
  )
}

export default Right
