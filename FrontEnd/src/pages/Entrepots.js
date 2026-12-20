import AddNew from '../components/AddNew';
import TableContent from '../components/TableContent';
import { Box,Typography } from '@mui/material';
import useFetch from '../data/useFetch';
import HandleDelete from '../data/HandleDelete';
import SearchField from '../components/SearchField';
import { useState } from 'react';
function Entrepots() {
  const [search , setSearch]  = useState('');
  const columns =[
      {header : "ID" , accessor : 'id'},
      {header : "Nom" , accessor : 'nom'},
      {header : "Adresse" , accessor : 'adresse'},
      {header : "Capacité Maximale" , accessor : 'capaciteMaximale'},
      {header : "Quantité Actuelle" , accessor : 'quantiteActuelle'},
      // {header : "Téléphone du Responsable" , accessor : 'telephone_resp'},
    ];
    const url = 'http://127.0.0.1:8000/api/entrepots/'
    const {data,error,loading} = useFetch(url)
    const filtredData = data ? data.filter(item =>
      item.nom.toLowerCase().includes(search.toLowerCase()) ||
      String(item.capaciteMaximale).includes(search) ||
      String(item.quantiteActuelle).includes(search) ||
      item.adresse.toLowerCase().includes(search.toLowerCase())
      ) : [];
    if (loading) {
          return (<Box><Typography>is loading...</Typography></Box>)
        }
    if (error) {
      return (<Box><Typography color='error'>Error : {error}</Typography></Box>)
    }
  return (
    <Box>
      <Box
      width={'100%'}
      display={'flex'}
      flexDirection={'row'}
      alignItems = 'center'
      justifyContent={'center'}
      >
      <SearchField search = {search} setSearch ={setSearch}/>
      </Box>
      <AddNew elemntName={'entrepot'} />
      <TableContent columns={columns} data={filtredData} onDelete={HandleDelete} url={url} type = 'entrepot'/>
    </Box>
  )
}

export default Entrepots