import React from 'react'
import heroImg from "../../assets/image/avataaars.svg"
export default function Home() {
  return (
    <>
      <div className='home d-flex flex-column align-items-center justify-content-center  text-white py-5'>
        <img src={heroImg} alt="heroImg" />
        <h1 className=' fw-bold'>start Framework</h1>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="line me-3" ></div>
          <i className="fa-solid fa-star"></i>
          <div className="line ms-3 " > </div>
        </div>
        <span>Graphic Artist - Web Designer - Illustrator</span>



      </div>
    </>
  )
}
