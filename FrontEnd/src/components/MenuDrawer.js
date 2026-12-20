import React from 'react';
import {Drawer,List,ListItemButton,ListItemText,Box , Link,ListItemIcon, Typography} from '@mui/material';
import DashboardIcon from '../assets/icons/dashboard.png'
import DetteIcon from '../assets/icons/dette.png'
import BeneficeIcon from '../assets/icons/benefice.png'
import AdminIcon from '../assets/icons/white_admin.png'
import ParametreIcon from '../assets/icons/parametre.png'
import FraisIcon from '../assets/icons/frais.png'
import { useLocation } from 'react-router-dom';
function MenuDrawer({open,toggleDrawer}) {
  const location = useLocation()
    const menuItem =[
      {text:'Dashboard' , path : '/dashboard' , icon :DashboardIcon },
      {text:'Gestion de Dettes' , path : '/dettes' , icon :DetteIcon },
      {text:'Gestion de Admins' , path : '/admins' , icon :AdminIcon },
      {text:'Gestion de Bénefices' , path : '/benefices' , icon :BeneficeIcon },
      {text:'Analyse de Frais' , path : '/frais' , icon :FraisIcon },
      {text:'Paramétre' , path : '/parametre' , icon :ParametreIcon },

    ];
  return (
   <Box alignItems={'center'}>
      <Drawer
      variant='persistent'
      anchor='left'
      open = {open}
      onClose={toggleDrawer(false)}
      sx={{
        '& .MuiDrawer-paper' : {
          width : '300px',
          backgroundColor : 'var(--accent2)',
          pt : '40px',
        }
      }}
      >
        <Typography
        sx={{
          color : 'var(--bg)',
          textAlign : 'center',
          fontFamily : 'Inter , sans-serif',
          fontWeight : '600',
          fontSize : '22px',
          backgroundColor : 'var(--accent1)'
        }}
        >
          M E N U
        </Typography>
        <List>
        {menuItem.map((item,index)=>(
            <ListItemButton
            key={index}
            className='list_item'
            component= {Link}
            to = {item.path}
            sx={{
              '&.Mui-selected':{
                // backgroundColor: 'var(--accent1)',
                // color : 'var(--accent1)'
              }
            }}
            selected = {location.pathname === item.path} 
            >
              <ListItemIcon>
               <img src={item.icon} alt={item.text}  style = {{width : '35px', height : '35px'}}/>
              </ListItemIcon>
              <ListItemText
              primary={item.text}
              primaryTypographyProps={{ className: 'list_item_text' }}
              >
                {item.text}
              </ListItemText>
            </ListItemButton>
        ))}
        </List>
      </Drawer>
   </Box>
  )
}

export default MenuDrawer;