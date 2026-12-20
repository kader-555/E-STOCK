import {useState} from 'react'
import {Route , Routes , useLocation} from 'react-router-dom';
import {Box} from '@mui/material';
import './App.css';

// les pages 
import Accueil from './pages/Accueil';
import Commandes from './pages/Commandes';
import Clients from './pages/Clients';
import Entrepots from './pages/Entrepots';
import Fournisseurs from './pages/Fournisseurs';
import Produits from './pages/Produits';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import AjouterProduit from './pages/AjouterProduit'

import Dashboard from './pages/Dashboard'
import Admins from './pages/Admins'
import Benefices from './pages/Benefices'
import Dettes from './pages/Dettes'
import Parametre from './pages/Parametre'
import Frais from './pages/Frais'
import Navbar from './components/Navbar';
import Footer from './components/Footer'
import MenuDrawer from './components/MenuDrawer';
import PageHeader from './components/PageHeader';
import AjouterFournisseur from './pages/AjouterFournisseur';
import AjouterEntrepot from './pages/AjouterEntrepot';
const App = () => {
  const location = useLocation();
   const hideHeaderRoutes = [
    "/Produits/ajouter_produit",
    "/Fournisseurs/ajouter_fournisseur",
    "/Entrepots/ajouter_entrepot"
  ];

  const drawerWidth =300
  const [open,setOpen] = useState(false);
  const toggleDrawer = (state)=>()=>{
    setOpen(state)
  }
  return (
      
    <Box >
        <MenuDrawer open ={open}  toggleDrawer={toggleDrawer}/>
        <Box
        sx={{flex: 1, ml: open ? `${drawerWidth}px` : 0, transition: 'margin-left 200ms ease' ,
      display : 'flex',
      flexDirection : 'column',
      minHeight : '100vh',
       }}
        >
        <Navbar />
        {!hideHeaderRoutes.includes(location.pathname) ? <PageHeader open={open} toggleDrawer={toggleDrawer}/> : null}
        <Box flex={1}>
        <Routes>
           <Route path = "/" element = {<Accueil />}/>
           <Route path = "/Commandes" element = {<Commandes />}/>
           <Route path = "/Produits" element = {<Produits />}/>
           <Route path = "/Clients" element = {<Clients />}/>
           <Route path = "/Fournisseurs" element = {<Fournisseurs />}/>
           <Route path = "/Entrepots" element = {<Entrepots />}/>
           <Route path = "/Notifications" element = {<Notifications />}/>
           <Route path = "/Profile" element = {<Profile />}/>
           <Route path = "/Fournisseurs/ajouter_fournisseur" element = {<AjouterFournisseur/>}/>
           <Route path = "/Produits/ajouter_produit" element = {<AjouterProduit />}/>
           <Route path = "/Entrepots/ajouter_entrepot" element = {<AjouterEntrepot />}/>
           <Route path = "/Dashboard" element = {<Dashboard />}/>
           <Route path = "/Admins" element = {<Admins />}/>
           <Route path = "/Frais" element = {<Frais />}/>
           <Route path = "/Benefices" element = {<Benefices />}/>
           <Route path = "/Dettes" element = {<Dettes />}/>
           <Route path = "/Parametre" element = {<Parametre />}/>
        </Routes>
        </Box>
        <Footer />
        </Box>
        
        
    </Box>
  )
}

export default App