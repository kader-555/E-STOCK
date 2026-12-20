import React, {useState, useEffect} from 'react'
import {
    Table, TableRow,TableBody , TableCell,Stack, TableContainer, TableHead, Paper, IconButton,
    Box
} from '@mui/material'
import DeleteIcon from '../assets/icons/delete.png';
import DeleteHoveredIcon from '../assets/icons/delete_hovered.png';
import DetailIcon from '../assets/icons/detail.png';
import DetailHoveredIcon from '../assets/icons/detail_hovered.png';
import EditIcon from '../assets/icons/edit.png';
import EditHoveredIcon from '../assets/icons/edit_hovered.png';
import NoDataImg from '../assets/images/noData.png';
import Detail from './Detail';
function HoverIconButton({ defaultSrc, hoveredSrc, alt, onClick }) {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <IconButton
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
        >
            <img src={isHovered ? hoveredSrc : defaultSrc} alt={alt} className='table_icons' />
        </IconButton>
    )
}

function TableContent({columns, data,onDelete,url,type}) {
const [rows,setRows] = useState(Array.isArray(data) ? data : []);

const [detailOpen , setDetailOpen] = useState(false);
const [selectedItem, setSelectedItem] = useState(null);

function handleDetailOpen(item){
    setSelectedItem(item);
    setDetailOpen(true);
}
function handleDetailClose(){
    setSelectedItem(null);
    setDetailOpen(false);
}
useEffect(()=>{
    setRows(Array.isArray(data) ? data : [])
},[data])

if(!Array.isArray(rows)||rows.length === 0) {
    return <Box
        width="100vw"
        height="60vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <img src={NoDataImg} alt="no data to fetch" style={{objectFit: 'cover', maxWidth: 400, maxHeight: 400}} />
      </Box>;
}
  return (
    <TableContainer component={Paper} sx={{
        width : '100%',
        height: '100%'
    }} >
        <Table
        size='small'
        >
            {/* Header */}
            <TableHead
            sx={{
                width : '100%',
                backgroundColor : 'var(--accent1)',
                height : "50px"
                

            }}
            >
                <TableRow>
                {columns.map(
                    (col,index) => (
                        <TableCell
                        key={index} 
                        sx={{
                            color : 'var(--bg)',
                            fontFamily : 'Inter , sans-serif',
                            fontWeight : '600',
                            fontSize :'18px'
                        }}
                        >
                            {col.header}
                        </TableCell>
                ))}
                <TableCell
                sx={{
                            color : 'var(--bg)',
                            fontFamily : 'Inter , sans-serif',
                            fontWeight : '600',
                            fontSize :'18px',
                            width: '100px'
                        }}
                >Actions</TableCell>
                </TableRow>
            </TableHead>
            {/* Body */}
            <TableBody>
            {rows.map(
                (row,index) => (
                    <TableRow
                    sx={{
                        backgroundColor : index % 2 === 0 ? 'var(--accent3)' : 'var(--bg)',
                        height : '10px'

                    }}
                    key={index}>
                        {columns.map(
                            (col,index) =>(
                                <TableCell
                                key={index}
                                sx={{
                                    color : 'var(--accent2)',
                                    fontFamily : 'Inter , sans-serif',
                                    fontWeight : '400',
                                    fontSize :'18px'
                        }}
                                >
                                    {row[col.accessor] ?? 'N/A' } 
                                </TableCell>
                            )
                        )}
                        <TableCell>
                             <Stack
                             display={'flex'}
                             flexDirection={'row'}
                             alignItems={'center'}
                             spacing={1}
                             >
                                <HoverIconButton
                                    defaultSrc={DeleteIcon}
                                    hoveredSrc={DeleteHoveredIcon}
                                    alt="delete icon"
                                    onClick={async()=>{
                                        const confirmed = window.confirm('Voulez-vous vraiment supprimer cet élément ?');
                                        if(!confirmed) return;
                                        try{
                                            const ok = await onDelete(url,row.id);
                                            if(ok){
                                                setRows(prev=> prev.filter(r=> r.id !== row.id));
                                            }
                                        }catch(err){
                                            alert(err?.message || 'Suppression échouée');
                                        }
                                    }}
                                />
                                                                {(type === 'fournisseur' || type === 'produit' || type === 'entrepot') && (
                                                                    <HoverIconButton defaultSrc={EditIcon} hoveredSrc={EditHoveredIcon} alt="edit icon" />
                                                                )}
                                <HoverIconButton defaultSrc={DetailIcon} hoveredSrc={DetailHoveredIcon} alt="detail icon" onClick={()=>handleDetailOpen(row)} />
                                </Stack>   
                        </TableCell>
                    </TableRow>

                )
            )}
            </TableBody>
        </Table>
        <Detail open={detailOpen} item={selectedItem} type= {type} onClose={handleDetailClose} />
     </TableContainer>
    
    
  )
}

export default TableContent