import React from 'react';
import {Box , Typography , Stack  , IconButton ,Link} from '@mui/material';
import  GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SysKatIcon from '../assets/images/syskat.png'
const contactEmail = process.env.REACT_APP_CONTACT_EMAIL;
function Footer() {
  return (
    <Box height={'200px'} 
    width={"1600"}
    bgcolor={"var(--accent2)"}
    p= {10}
    gap={'20px'}
    position={'flex'}
    bottom={0}
    >
      {/* Top section  */}
      <Box
      sx={{
        display : 'flex',
        justifyContent : 'space-between',
        alignItems : 'center',
        mb: 3
      }}
      >
        {/* left section */}
        <Stack spacing={6}>
          <Link to ='#' underline = 'hover' sx={{color : 'var(--accent3)', fontFamily : 'Inter' , fontSize : '16px'}} >Condition D'utilisations</Link>
          <Link to ='#' underline = 'hover' sx={{color : 'var(--accent3)', fontFamily : 'Inter' , fontSize : '16px'}} >Politique de Confidentialité</Link>
        </Stack>
        {/* Logos Sections */}
        <Stack 
        alignItems='center' spacing={6} direction={'row'}
        >
          <Stack>
            <img src={SysKatIcon} alt="syskat icon" width={'201px'} height={'75px'} />
          </Stack>
          <Stack direction={'row'} spacing={2}>
          {contactEmail && <a href={`mailto:${contactEmail}`} target="_blank" rel="noopener noreferrer">
  <IconButton className='social-icon' sx={{backgroundColor: "var(--accent3)", '&:hover': {backgroundColor: "var(--accent1)"}}}>
    <EmailIcon />
  </IconButton>
</a>}
<a href="https://www.linkedin.com/in/mouhamed-abdelkader-7b02682b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app " target="_blank" rel="noopener noreferrer">
  <IconButton className='social-icon' sx={{backgroundColor: "var(--accent3)", '&:hover': {backgroundColor: "var(--accent1)"}}}>
    <LinkedInIcon />
  </IconButton>
</a>
<a href="https://github.com/kader-555" target="_blank" rel="noopener noreferrer">
  <IconButton className='social-icon' sx={{backgroundColor: "var(--accent3)", '&:hover': {backgroundColor: "var(--accent1)"}}}>
    <GitHubIcon />
  </IconButton>
</a>
          </Stack>
        </Stack>
        {/* Right section */}
        <Stack spacing={6}>
          <Link to ='#' underline = 'hover' sx={{color : 'var(--accent3)', fontFamily : 'Inter' , fontSize : '16px', textAlign: 'right'}}>À propos de nous </Link>
          <Link to ='#' underline = 'hover' sx={{color : 'var(--accent3)', fontFamily : 'Inter' , fontSize : '16px', textAlign : 'right'}} >Contactez-nous</Link>
        </Stack>
      </Box>
      {/* Bottom section */}
      <Typography variant="body2"   align="center" color='var(--accent3)' fontFamily={'Inter'} fontSize={'16px'} mt={'60px'}>© 2025 E-STOCK - Tous droits réservés
        </Typography>
    </Box>
  )
}

export default Footer;