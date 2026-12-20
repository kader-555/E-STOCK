import useFetch from '../data/useFetch';
import { Box , Typography} from '@mui/material';
import TableContent from '../components/TableContent';
import HandleDelete from '../data/HandleDelete';
function Commandes() {
    const columns =[
      {header : "ID" , accessor : 'id'},
      {header : "Client" , accessor : 'client'},
      {header : "Statut" , accessor : 'statut'},
      {header : "Date" , accessor : 'date'},
    ];
    const url = 'http://127.0.0.1:8000/api/commandes/'
    const {data,error,loading} = useFetch(url)
      
    if (loading) {
          return (<Box><Typography>is loading...</Typography></Box>)
        }
    if (error) {
      return (<Box><Typography color='error'>Error : {error}</Typography></Box>)
    }
  return (
    <Box >
      <TableContent columns = {columns} data={data} onDelete={HandleDelete} url={url}/>
    </Box>
  )
}

export default Commandes