import React from 'react';
import { Box, Typography} from '@mui/material';
import TableContent from '../components/TableContent';
import useFetch from '../data/useFetch';
import HandleDelete from '../data/HandleDelete';
import SearchField from '../components/SearchField';
import { useState } from 'react';

function Clients() {
  const [search , setSearch]  = useState('');
  const columns = [
  { header: "ID", accessor: 'id' },
  { header: "Nom", accessor: 'nom' },
  { header: "Adresse", accessor: 'adresse' },
  { header: "Montant Impayées", accessor: 'montantImpayee' },
  { header: "Téléphone", accessor: 'telephone' },
];
  const url = 'http://127.0.0.1:8000/api/clients/'
  const {data,error,loading} = useFetch(url)
  const filtredData = data ? data.filter(item =>
      item.nom.toLowerCase().includes(search.toLowerCase()) ||
      String(item.telephone).includes(search)||
      item.adresse.toLowerCase().includes(search.toLowerCase())||
      item.montantImpayee.toString().includes(search)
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
      <TableContent columns={columns} data={filtredData} onDelete={HandleDelete} url={url} type={'clients'}/>
    </Box>
  )
}

export default Clients