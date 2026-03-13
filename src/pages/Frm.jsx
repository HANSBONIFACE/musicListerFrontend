import React from 'react'
import MForm from './MForm'
import MPreview from './MPreview'
import { useState } from 'react'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom';

function Frm() {
  const [formData,setFormData]=useState({
      image:'',
      director:'',
      name:'',
      artist:'',
      language:'',
      song:''
  })
  return (

    <div className='d-flex justify-content-center' style={{marginTop:"100px"}}>
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "fixed",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          top: 0,
          left: 0,
        }}
      >
        <source src="https://www.pexels.com/download/video/7101913/" type="video/mp4" />
      </video>
        <div style={{ position: "relative", zIndex: 10,marginBottom:'200px' }} className="d-flex">
    <MForm formData={formData} setFormData={setFormData} />
    <div className='bg-white p-4 rounded' style={{height:'80px',backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#000B58)'}}>
    <Link to={'/allsongs'}>
    <Button variant='contained'>All Songs</Button>
    </Link></div>
    <MPreview formData={formData} />
  </div>
    </div>

  )
}

export default Frm