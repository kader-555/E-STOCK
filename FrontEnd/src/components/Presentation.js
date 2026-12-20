import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import React from 'react';
import box from '../assets/icons/box.png';
import fournisseur from '../assets/icons/fournisseur.png';
import users from '../assets/icons/users.png';
import Admin from '../assets/icons/Admin.png';
import commande from '../assets/icons/commande.png';
import entrepot from '../assets/icons/entrepot.png';

const data = [
  { title: 'Gestion de Produits', description: 'Gérez facilement votre inventaire de produits avec un suivi en temps réel des stocks et des mouvements.', icon: box, path : '/Produits' },
  { title: 'Gestion de Fournisseurs', description: 'Maintenez des relations solides avec vos fournisseurs et suivez vos commandes d\'approvisionnement.', icon: fournisseur, path : '/Fournisseurs' },
  { title: 'Gestion de Clients', description: 'Centralisez vos informations clients et améliorez votre service client avec une base de données complète.', icon: users , path : '/Clients'},
  { title: 'Gestion de Commandes', description: 'Suivez et gérez toutes vos commandes clients et fournisseurs en un seul endroit.', icon: commande , path : '/Commandes'},
  { title: 'Gestion d\'Entrepôts', description: 'Organisez et optimisez vos espaces de stockage pour une gestion efficace de vos entrepôts.', icon: entrepot , path : '/Entrepots'},
  { title: 'Gestion des Admins', description: 'Contrôlez les accès et les permissions de votre équipe administrative.', icon: Admin ,path : '/admins'},
];

function Presentation() {
  return (
    <Box 
      bgcolor={'var(--accent1)'}
      sx={{
        display: 'flex',
        height: { xl :'420px' , lg :'360px' , md :'340px', sm:'320px' ,xs : '300px'},
        overflowX: 'auto',
        overflowY : 'hidden',
        gap: '16px',
        padding: '20px',
        // Hide scrollbar for all browsers
        scrollbarWidth: 'none', // Firefox
        msOverflowStyle: 'none', // IE and Edge
        '&::-webkit-scrollbar': {
          display: 'none', // Chrome, Safari, Opera
        },
      }}
    >
      {data.map((item, index) => (
        <Card
          key={index}
          sx={{
            minWidth: { xl :'300px' , lg :'290px' , md :'280px' , sm:'260px' ,xs : '200px'} ,
            maxWidth: { xl :'350px' , lg :'340px' , md :'320px' , sm:'300px' ,xs : '280px'},
            height: { xl :'400px' , lg :'340px' , md :'320px', sm:'300px' ,xs : '280px'},
            flexShrink: 0,
            alignItems :'center',
            backgroundColor: 'var(--bg)',
            paddingTop : '12px',
            paddingBottom :'12px',
            // boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
            '&:hover': {
              transform: 'translateY(-3px)',
              border : '3px solid var(--accent2)'
            },
          }}
        >
          <CardContent sx={{ 
            padding: '24px',
            height: { xl :'340px' , lg :'320px' , md :'300px', sm:'250px' ,xs : '200px'},
            display: 'flex',
            flexDirection: 'column',
            justifyContent : 'center' ,
            alignItems: 'center',
            textAlign: 'center',
           gap : '0px'
          }}>
            {item.icon && (
              <Box sx={{ 
                width: {xl : '40px' , lg : '32px' , md : '26px' , sm :'20px' , xs: '16px'}, 
                height: {xl : '40px' , lg : '32px' , md : '26px' , sm :'20px' , xs: '16px'}, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                backgroundColor: 'var(--accent3)',
                borderRadius: '5px',
                padding: '12px',

              }}>
                <img  
                  className='presentation_icons'
                  src={item.icon} 
                  alt={`${item.title} icon`} 
                />
              </Box>
            )}
            <Typography 
              variant='h6' 
              fontWeight={'bold'} 
              color='var(--accent2)'
              sx={{ fontSize: '26px', lineHeight: 1.2 }}
              mt = '10px'
            >
              {item.title}
            </Typography>    
            <Typography 
              color='var(--accent2)'
              sx={{ 
                fontSize:  {xl : '22px' , lg : '20px' , md : '18px' , sm :'16px' , xs: '12px'} ,
                opacity: 0.8,
                fontFamily :'Inter',
                flex: 1,
                fontWeight : 300,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {item.description}
            </Typography>
            <Button 
              component={Link}
              to = {item.path}
              sx={{
                color: 'var(--accent1)',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                padding: '8px 24px',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: 'var(--accent1)',
                  color: 'var(--bg)'
                }
              }}
            >
              Découvrir
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default Presentation;

