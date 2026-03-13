import React from 'react'
import TextareaAutosize from '@mui/material/TextareaAutosize';
import TextField from '@mui/material/TextField';
import { MdOutlineEmail } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { RiCustomerService2Fill } from "react-icons/ri";
import { Button } from '@mui/material';

function Contact() {
  return (
    <div>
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
        <source src="https://www.pexels.com/download/video/3345545/" type="video/mp4" />
      </video>
      
      <div style={{ position: "relative", zIndex: 1,margin:'70px',paddingBottom:'50px',paddingLeft:'30px',paddingRight:'30px', textAlign: "center", backgroundColor:"rgba(0, 0, 0, 0.78)" }}>
    <h1 style={{marginTop:'80px'}} className='text-white fs-1'><span style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span  style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span></h1>
    <div className='d-flex'> 
        <div>
       <h1 style={{marginTop:'80px'}} className='text-white fs-2 fw-bold'> Why Contact Us ?</h1> 
  <p className='text-white text-justify fs-4'>At M-Lister, we’re always here to help. Whether you have questions, feedback, or need support, our team is ready to assist you. Reach out to us anytime through our contact form or email, and we’ll get back to you as quickly as possible. Your thoughts matter to us, and we’re committed to providing reliable, friendly, and prompt responses. Let’s stay connected!</p>
    </div>
    <div className='mt-5 mb-5 bg-white rounded-circle'>
        <img className='ms-4' src="https://wallpapers.com/images/hd/contact-icon-phone-signal-hlszuljfbgdo3skp.png" width={'200px'} alt="" />
    </div>
    </div>
    </div>
    <br /><br /><br /><br /><br />
    <div style={{ position: "relative", zIndex: 1,margin:'70px',paddingBottom:'50px',paddingLeft:'30px',paddingRight:'30px', textAlign: "center", backgroundColor:"rgba(0, 0, 0, 0.78)" }}>
      <h1 style={{marginTop:'80px'}} className='text-white fs-1'><span style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span  style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span></h1>
  <div  className='d-flex'>
      <div style={{width:'500px'}} className='bg-black'>
  <h1 style={{marginTop:'80px'}} className='text-white fs-2 fw-bold'>Get In Touch</h1>
  <br />
  <h3 className='d-flex ms-5 text-white'><MdOutlineEmail className='mt-2 me-2'/> mlister24@gmil.com</h3>
  <br />
  <h3 className='d-flex ms-5 text-white'><FaInstagram className='mt-2 me-2'/> @__M_Lister__</h3>
  <br />
  <h3 className='d-flex ms-5 text-white'><RiCustomerService2Fill className='mt-2'/> +91-9567259848 & 0484-2502390</h3>
  <br />
      </div>
      <div style={{width:'1000px'}} className='bg-white p-5'>
        <div className='d-flex flex-column justify-content-center'>
               <div className='d-flex justify-content-center'>
                <TextField required label="First Name" variant="filled" style={{ width:500 }} className='me-4'/>
                <TextField required label="Last Name" variant="filled" style={{ width:500 }} />
               </div>
               <br />
              <TextField required label="Email" variant="filled" />
              <br />
              <TextareaAutosize
  aria-label="minimum height"
  minRows={4}
  label="Message"
  style={{ width: 900 }}
/>
              <br />
              <Button variant='contained' className='bg-dark'>send</Button>
            </div>
      </div>
      </div>
    </div>
    <br /><br /><br /><br /><br />
    </div>
  )
}

export default Contact