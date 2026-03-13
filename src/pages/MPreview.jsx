import React from 'react'
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

function MPreview({formData}) {
  const {image,director,name,artist,laguage}=formData
  return (
    <div className='ms-5'>
      <Paper className='d-flex flex-column' sx={{backgroundImage: 'linear-gradient(to bottom,#000B58,#134686,#134686,#000B58)',height:'550px',width:'500px'}} elevation={24}>
        <div className='d-flex justify-content-center mt-4'>
        <img src={formData.image} className='rounded border-2 mb-4' alt="" height={'100px'} width={'100px'} />
        </div>
        <Divider className='bg-black mx-3'></Divider>
        <Typography variant='h3' align='center' className='my-3 text-white' >{formData.name!=""? formData.name:"Name"}</Typography>
        <Divider className='bg-black mx-5'></Divider>
        <Typography variant='h4' align='center' className='my-2 text-white' >{formData.director!=""? formData.director:"Music Director"}</Typography>
        <Divider className='bg-black mx-5'></Divider>
        <Typography variant='h4' align='center' className='my-2 text-white' >{formData.artist!=""? formData.artist:"Artist"}</Typography>
        <Divider className='bg-black mx-5'></Divider>
        <Typography variant='h4' align='center' className='my-2 text-white' >Language : {formData.language}</Typography>

      </Paper>
    </div>
  )
}

export default MPreview