import React from 'react'

function Pnf() {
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
        <source src="https://www.pexels.com/download/video/8478590/" type="video/mp4" />
      </video>


  <div
    style={{
      position: "relative",
      zIndex: 1,
      textAlign: "center",
      marginTop: "200px"
    }}
  >
    <h1
      style={{ fontFamily: "'Rubik Glitch', system-ui", fontSize:'300px',color:'white' }}
    >
      404
    </h1>
    <h1
      style={{ fontFamily: "'Rubik Glitch', system-ui", fontSize:'150px',color:'white',marginTop:"-100px" }}
    >
      ERROR
    </h1>
  </div>
  </div>
    
  )
}

export default Pnf