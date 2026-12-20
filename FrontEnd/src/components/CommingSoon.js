import React from 'react'
import ComingSoonImg from '../assets/images/comingSoon.png';
import {Box} from '@mui/material';
function CommingSoon() {
  return (
    <Box
        width="100vw"
        height="60vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <img src={ComingSoonImg} alt="no data to fetch" style={{objectFit: 'cover', maxWidth: 400, maxHeight: 400}} />
      </Box>
  )
}

export default CommingSoon