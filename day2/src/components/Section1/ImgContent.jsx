import React from 'react'

const ImgContent = (props) => {
  return (
    <div>
     
      <img className='w-60  h-110 rounded object-cover' src={props.img} alt=""  />
     <h3 className='absolute text-white text-[12px] px-5 py-6.5 bottom-16.5 shadow'>Lorem ipsum dolor sit <br />amet consectetur,<br /> adipisicing elit. <br />Minus, eum! Lorem ipsum <br />dolor sit amet <br />consectetur adipisicing.</h3>
   
    <div className='absolute bottom-6'>
    <button style={{backgroundColor:props.clr}} className='ml-4 py-3 px-2 rounded bg-blue-600'>{props.btnCont} <i className=" ri-arrow-right-line"></i></button>
    </div>


    </div>
  )
}

export default ImgContent
