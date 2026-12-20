import {React } from 'react';
import {Box,Stack,IconButton} from '@mui/material';
import MenuIcon from '../assets/icons/menu.png';
// import FilterIcon from '../assets/icons/filter.png';

import ArrowIcon from '../assets/icons/arrow.png' ;

function PageHeader({open,toggleDrawer}) {
    
   return (
    <Box
    sx={{
      display: 'flex',
      flexDirection: { xs: 'column', sm: 'row' },
      justifyContent: 'space-between',
      alignItems: { xs: 'stretch', sm: 'center' },
      width: '100%',
      maxWidth: '100%',
      px: { xs: 2, sm: 3, md: 5 },
      py: 2,
      gap: 2,
    //   bgcolor: 'var(--bg)',
      boxSizing: 'border-box'
    }}
    >
        {/* the left section (menu , filtericon , filter label) */}
        <Stack
        direction={'row'}
        alignItems={'center'}
        spacing={1}
        sx={{ 
          minWidth: 'fit-content',
          flexShrink: 0
        }}
        >
            <IconButton 
            onClick={toggleDrawer(!open)}
            ><img src={ open ? ArrowIcon : MenuIcon} alt="MenuButton" className = "icons"/> </IconButton>
            {/* <Stack
            direction={'row'}
            alignItems={'center'}
            >
            <IconButton>
                <div
                style={{ transform: open ? "rotateY(180deg)" : "rotateY(0deg)" }}
                >
                <img src={FilterIcon} alt="FilterIcon" className = "icons" /> 
                </div>
                </IconButton>
            </Stack> */}
            </Stack>
        
    </Box>
  )
}

export default PageHeader