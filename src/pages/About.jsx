import React from 'react'

function About() {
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
        <source src="https://www.pexels.com/download/video/2890236/" type="video/mp4" />
      </video>

  <div style={{ position: "relative", zIndex: 1,margin:'70px',paddingBottom:'50px',paddingLeft:'30px',paddingRight:'30px', textAlign: "center", backgroundColor:"rgba(0, 0, 0, 0.78)" }}>
    <h1 style={{marginTop:'80px'}} className='text-white fs-1'><span style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span  style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span></h1>
    <div className='d-flex'> 
        <div>
       <h1 style={{marginTop:'80px'}} className='text-white fs-2 fw-bold'>About Us</h1> 
  <p className='text-white text-justify fs-4'>M-Lister is a modern and intuitive music discovery platform designed to bring your listening experience to life. Whether you're exploring new tracks, organizing your favorite playlists, or rediscovering hidden gems, M-Lister makes it simple, fast, and enjoyable. Built with a passion for music and technology, our mission is to give every listener a clean, seamless, and personalized way to connect with the songs they love. At M-Lister, we believe music should be easy to access, beautifully presented, and always within reach — anytime, anywhere.</p>
    </div>
    <div className='mt-5 mb-5 bg-white rounded-circle'>
        <img className='ms-4' src="https://www.freepnglogos.com/uploads/music-logo-icon-png-31.png" width={'200px'} alt="" />
    </div>
    </div>
    <br /><br /><br /><br /><br /><br />

    <div style={{ position: "relative", zIndex: 1,margin:'70px',paddingBottom:'50px',paddingLeft:'30px',paddingRight:'30px', textAlign: "center", backgroundColor:"rgba(0, 0, 0, 0.78)" }}>
    <h1 style={{marginTop:'80px'}} className='text-white fs-1'><span style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span  style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span></h1>
    <div className='d-flex'>
        <div>
           <img className='ms-4 mt-5' src="https://www.pngplay.com/wp-content/uploads/7/Mission-PNG-Clipart-Background.png" width={'200px'} alt="" /> 
        </div>
        <div>
       <h1 style={{marginTop:'80px'}} className='text-white fs-2 fw-bold'>Mission</h1> 
  <p className='text-white text-justify fs-4'>Our mission at M-Lister is to make music discovery effortless and enjoyable.
We aim to provide a clean, fast, and intuitive platform where listeners can organize their favorite tracks, explore new artists, and enjoy a seamless audio experience—anytime, anywhere.</p>
  </div>
  </div>
  </div>
</div>
<br /><br /><br />
<div style={{ position: "relative", zIndex: 1,margin:'70px',paddingBottom:'50px',paddingLeft:'30px',paddingRight:'30px', textAlign: "center", backgroundColor:"rgba(0, 0, 0, 0.78)" }}>
    <h1 style={{marginTop:'80px'}} className='text-white fs-1'><span style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span  style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span></h1>
    <div className='d-flex'> 
        <div>
       <h1 style={{marginTop:'80px'}} className='text-white fs-2 fw-bold'></h1> 
  <p className='text-white text-justify fs-4'>Our vision is to become the most user-friendly and accessible music platform, delivering personalized listening experiences while inspiring people to connect with the music they love.
We believe in simplicity, clarity, and creating an interface that brings music closer to everyone.</p>
    </div>
    <div>
        <img className='ms-4 mt-5' src="https://static.vecteezy.com/system/resources/previews/014/569/293/original/eye-icon-simple-flat-eye-design-vision-care-concept-wear-glasses-for-a-clear-vision-png.png" width={'200px'} alt="" />
    </div>
    </div>
    <br /><br /><br />
    </div>
    <br /><br /><br /><br /><br /><br />
</div>
  );
}

export default About