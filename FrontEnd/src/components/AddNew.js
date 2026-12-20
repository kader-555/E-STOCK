import { Box , Button  } from '@mui/material'
import { Link } from 'react-router-dom';
import AddIcon from '../assets/icons/add.png';
import React from 'react'

function AddNew({elemntName}) {
  return (
    <Box
    alignItems={'right'}
    mt = '10px'
    mb = '10px'
    >
      
    <Button component={Link} to = {`ajouter_${elemntName}`} 
    startIcon = {<img src={AddIcon} alt='Add icon' className='arrow_icon'/>}
    variant='contained'
    sx={{
      bgcolor : 'var(--accent1)',
      color : 'var(--bg)',
      fontFamily : 'Inter , Sans-serif',
      fontSize : '12px',
      width : '250px',
      height : '45px',
      ml : '10px',
      
    }}
    >
      Ajouter Un {elemntName}
    </Button>
    
    </Box>
  )
}

export default AddNew