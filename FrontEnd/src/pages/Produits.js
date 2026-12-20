import useFetch from '../data/useFetch';
import HandleDelete from '../data/HandleDelete';
import {useState} from 'react';
import { Box ,Typography} from '@mui/material';
import TableContent from '../components/TableContent';
import AddNew from '../components/AddNew';
import SearchField from '../components/SearchField';
function Produits() {
    const [search , setSearch]  = useState('');

    const columns =[
      {header : "ID" , accessor : 'id'},
      {header : "Nom" , accessor : 'nom'},
      {header : "Fournisseur" , accessor : 'fournisseur'},
      {header : "Entrepot" , accessor : 'entrepot'},
      {header : "Prix unitaire" , accessor : 'prix'}
    ];
    const url = 'http://127.0.0.1:8000/api/produits/'
    const {data,error,loading} = useFetch(url)
    const filtredData = data ? data.filter(item =>
      item.nom.toLowerCase().includes(search.toLowerCase()) 
      ) : [];
    
    if (loading) {
          return (<Box><Typography>is loading...</Typography></Box>)
        }
    if (error) {
      return (<Box><Typography color='error'>Error : {error}</Typography></Box>)
    }
  return (
    <Box >
      
      <Box
      width={'100%'}
      display={'flex'}
      flexDirection={'row'}
      alignItems = 'center'
      justifyContent={'center'}
      >
      <SearchField search = {search} setSearch ={setSearch}/>
      </Box>
      <AddNew  elemntName={'produit'}/>
      <TableContent columns = {columns} data = {filtredData} onDelete={HandleDelete} url={url} type={'produit'}/>
        </Box>
  )
}

export default Produits