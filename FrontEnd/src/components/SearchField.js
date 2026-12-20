import React from 'react'
import SearchIcon from '@mui/icons-material/SearchRounded';
import {Stack,TextField} from '@mui/material';
function SearchField({search,setSearch}) {
  return (
    <Stack
        direction={'row'}
        spacing={1}
        sx={{ 
          minWidth: 'fit-content',
          flexShrink: 0,
          maxWidth: '100%',
          mb : 2,
        }}>
            <TextField 
                size='small'
                variant='outlined'
                placeholder='écrire ici...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{
                    minWidth: "500px" ,
                    maxWidth: '900px',
                    flexShrink: 0,
                    '& .MuiOutlinedInput-root' : {
                        '& fieldset' : {
                            borderColor : 'var(--accent3)'
                        },
                        '&:hover fieldset':{
                            borderColor : 'var(--accent1)'
                        },
                        '&.Mui-focused fieldset' :{
                            borderColor : 'var(--accent2)'
                        }
                    },
                    '& .MuiInputBase-input' :{
                        color : 'var(--accent2)',
                        fontFamily : 'Inter, sans-serif'
                    }
                }}  
                InputProps={
                    {
                        startAdornment : <SearchIcon  sx={{color : 'var(--accent3) !important' , mr : 1}}/>
                    }
                }
            />
            
        </Stack>
  )
}

export default SearchField