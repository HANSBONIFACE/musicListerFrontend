import React from 'react'

function Partners() {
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
        <source src="https://www.pexels.com/download/video/7135103/" type="video/mp4" />
      </video>
      <div style={{ position: "relative", zIndex: 1,margin:'70px',paddingBottom:'50px',paddingLeft:'30px',paddingRight:'30px', textAlign: "center", backgroundColor:"rgba(0, 0, 0, 0.78)" }}>
        <h1 style={{marginTop:'80px'}} className='text-white fs-1'><span style={{ fontFamily: 'Great Vibes, cursive' }}>M</span>
  <span  style={{ fontFamily: 'Great Vibes, cursive', }}>Lister</span></h1>
  <h1 style={{marginTop:'80px'}} className='text-white fs-2 fw-bold'>Our Partners</h1><br />
       <div className='d-flex'>
        <div className='d-flec flex-column'>
        <img src="https://www.freepnglogos.com/uploads/spotify-logo-png/spotify-download-logo-30.png" width={'200px'} alt="" />
        <h4 className='text-white text-center'>Spotify</h4>
        </div>
        <div className='d-flec flex-column me-3'>
        <img src="https://static.vecteezy.com/system/resources/previews/027/179/361/non_2x/youtube-music-icon-logo-symbol-free-png.png" width={'200px'} alt="" />
        <h4 className='text-white text-center'>Youtube Music</h4>
        </div>
        <div className='d-flec flex-column me-3'>
        <img src="https://www.pngall.com/wp-content/uploads/13/Amazon-Music-Logo-PNG-Clipart.png" width={'200px'} alt="" />
        <h4 className='text-white text-center'>Amazon Music</h4>
        </div>
        <div className='d-flec flex-column me-3'>
        <img src="https://freepnglogo.com/images/all_img/apple-music-logo-png-e0aa.png" width={'200px'} alt="" />
        <h4 className='text-white text-center'>Apple Music</h4>
        </div>
        <div className='d-flec flex-column me-3'>
        <img src="https://www.seekpng.com/png/full/8-81662_google-play-music-png-google-play-music-logo.png" width={'180px'} alt="" />
        <h4 className='text-white text-center'>Google Play Music</h4>
        </div>
        <div className='d-flec flex-column me-3'>
        <img src="https://www.pngall.com/wp-content/uploads/13/Soundcloud-Logo-PNG-Picture.png" width={'200px'} alt="" />
        <h4 className='text-white text-center'>SoundCloud</h4>
        </div>
        <div className='d-flec flex-column me-2'>
        <img src="https://play-lh.googleusercontent.com/kl-7LqnjbT0onFUgWNrcz06oRXovfvO_GVYZoLW1jNwl8NlpFx8NCwKgXuvp1hbWdZI" width={'200px'} alt="" />
        <h4 className='text-white text-center'>JioSaavn</h4>
        </div>
       </div>
      </div>
    </div>
  )
}

export default Partners