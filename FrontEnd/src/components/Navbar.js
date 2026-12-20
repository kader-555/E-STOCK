import React from 'react';
import {Link,NavLink} from 'react-router-dom';
import { Stack , Box} from '@mui/material';
import logo from '../assets/icons/logo.png';
import ProfileIcon from '../assets/icons/user.png'
import "../App.css"
const Navbar = () => {
  return (
    <Stack
      direction = 'row'
       justifyContent = "space-between"
       alignItems = 'center'
       padding={"4px 10px"}
    >
      <Link to = "/">
      <img src={logo} alt="logo"  />
      </Link>
      <Stack
       direction = 'row'
       sx = {{
        gap : {xl :"38px" , lg :'30px' , md :'22px', sm:'18px' ,xs : '12px'},
        fontSize: {xl :"24px" , lg :'20px' , md :'18px', sm:'18px' ,xs : '12px'}, 
      }}
       justifyContent = "center"
       alignItems = 'center'
       >
        <NavLink to = '/' className = { ({isActive}) => (isActive ? "active_item" : "deactive_item")} >Accueil</NavLink>
        <NavLink to= '/Commandes' className = { ({isActive}) =>  (isActive ? "active_item" : "deactive_item")} >Commandes</NavLink>
        <NavLink to= '/Produits' className = { ({isActive}) =>  (isActive ? "active_item" : "deactive_item")} >Produits</NavLink>
        <NavLink to= '/Clients' className = { ({isActive}) =>  (isActive ? "active_item" : "deactive_item")} >Clients</NavLink>
        <NavLink to= '/Fournisseurs' className = { ({isActive}) =>  (isActive ? "active_item" : "deactive_item")} >Fournisseurs</NavLink>
        <NavLink to= '/Entrepots' className = { ({isActive}) =>  (isActive ? "active_item" : "deactive_item")} >Entrepots</NavLink>
        <NavLink to= '/Notifications' className = { ({isActive}) =>  (isActive ? "active_item" : "deactive_item")} >Notifications</NavLink>
        
        
      </Stack>
        <Stack
        display={'flex'}
        flexDirection={'row'}
        alignItems={'center'}
        className='profile_section'
        >
          <Link to= '/Profile' className = "profile_item">Profile</Link>
          <Box
            sx={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent3)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img src={ProfileIcon} alt="profile" style={{objectFit: 'cover', width: '20px', height: '20px'}} />
          </Box>
          </Stack>
    </Stack>
  )
}
    

export default Navbar