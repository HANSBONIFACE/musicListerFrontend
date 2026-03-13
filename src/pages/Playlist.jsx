import React from 'react'
import { Button, Paper, Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';
import { MdDelete } from "react-icons/md";
import { getPlaylistAPI } from '../services/allAPIs';
import { useEffect } from 'react';
import { useState } from 'react';
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { deleteAllPlaylistAPI } from '../services/allAPIs';
import { deletePlaylistAPI } from '../services/allAPIs';

function Playlist() {

     const [songs, setSongs] = useState([]);
    
        const fetchSongs = async () => {
            const response = await getPlaylistAPI();
            console.log(response.data);
            setSongs(response.data);
        };

        const handleDeletePlaylist = async (id) => {
  try {
    await deletePlaylistAPI(id);   
    fetchSongs();               
  } catch (error) {
    console.log(error);
  }
};

 const handleDeleteAllplaylist = async () => {
  try {
    await deleteAllPlaylistAPI();   
    fetchSongs();               
  } catch (error) {
    console.log(error);
  }
 };

        const handlePdfDownload = async () => {
  console.log("Download PDF Clicked");

  const canvas = await html2canvas(document.getElementById('result'), {
    scale: 3,
    useCORS: true,
    allowTaint: true
  });
  const imgData = canvas.toDataURL('image/png');

  const pdf = new jsPDF('p', 'mm', 'a4');

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width; 

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save('playlist.pdf');
};

      useEffect(() => {
              fetchSongs();
          }, []);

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
        <source src="https://www.pexels.com/download/video/8513620/" type="video/mp4" />
      </video>
        <div className='d-flex justify-content-between' style={{position: "relative", zIndex: 10}}>
            
        <Button variant='contained' onClick={handlePdfDownload} sx={{marginTop:'100px',marginLeft:'100px',backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#000B58)'}} >Download</Button>
         
         <Link to={'/allsongs'}>
        <Button variant='contained' sx={{marginTop:'100px',backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#000B58)'}} >Add Songs</Button>
        </Link>

        <Button variant='contained' onClick={handleDeleteAllplaylist} sx={{marginTop:'100px',marginRight:'100px',backgroundImage: 'linear-gradient(to right,#000B58,#134686,#134686,#000B58)'}} >Clear Playlist</Button>
        </div>
        <Paper id='result' elevation={24} sx={{margin:'20px',padding:'20px',marginTop:'100px',marginBottom:'200px',position: "relative", zIndex: 10}}>
        <h1 className='text-center mb-5 text-white rounded border' style={{ marginTop: '50px', backgroundImage: 'linear-gradient(to right,#134686,#134686,#134686,#000B58)', height:'60px' }}>YOUR PLAYLIST</h1>
            <div>
                {songs.length === 0 ? (
                    <p className='text-white text-center'>No songs available.</p>
                ) : (
                    songs.map((song, index) => (
                        <div key={song.id} className='d-flex mb-3 rounded p-3' style={{ backgroundImage: 'linear-gradient(to right,#134686,#134686,#134686,#000B58)' }}>
                            <div>
                                <img src={song.image} width={'80px'} height={'90px'} />
                            </div>
                            <div className='d-flex flex-column justify-content-center ms-3'>
                                <h5 className='text-white'>{song.name}</h5>
                                <h6 className='text-white'>{song.director}, {song.artist}, Language:{song.language}</h6>
                                <div className='d-flex'>
                                    
                                    <Tooltip title="Delete song">
                                        <Button onClick={()=>handleDeletePlaylist(song.id)}><MdDelete  className='fs-5 text-danger' /></Button>
                                    </Tooltip>
                                </div>
                            </div>
                        </div>)))}
            </div>
            </Paper>
    </div>
  )
}

export default Playlist