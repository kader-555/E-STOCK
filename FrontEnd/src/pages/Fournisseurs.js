import AddNew from '../components/AddNew';
import TableContent from '../components/TableContent';
import { Box ,Typography } from '@mui/material';
import useFetch from '../data/useFetch';
import HandleDelete from '../data/HandleDelete';
import SearchField from '../components/SearchField';
import { useState } from 'react';
function Fournisseurs() {
  const [search , setSearch]  = useState('');
  const columns =[
      {header : "ID" , accessor : 'id'},
      {header : "Nom" , accessor : 'nom'},
      {header : "Email" , accessor : 'email'},
      {header : "Adresse" , accessor : 'adresse'},
      {header : "Téléphone" , accessor : 'telephone'},
      {header : "Mode Livraison" , accessor : 'modeLivraison'}
    ];
    const url = 'http://127.0.0.1:8000/api/fournisseurs/'
    const {data,error,loading} =  useFetch(url)
    const filtredData = data ? data.filter(item =>
      item.nom.toLowerCase().includes(search.toLowerCase()) ||
      String(item.telephone).includes(search) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.adresse.toLowerCase().includes(search.toLowerCase())||
      item.modeLivraison.toLowerCase().includes(search.toLowerCase())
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
      <AddNew elemntName={'fournisseur'} />
      <TableContent columns={columns} data={filtredData} onDelete={HandleDelete} url={url} type={'fournisseur'}/>
    </Box>
  )
}

export default Fournisseurs