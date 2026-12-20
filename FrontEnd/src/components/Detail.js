import React from 'react'
import {Box , Button, Modal, Stack , Typography} from '@mui/material'
import DetailBG from '../assets/images/detaill_bg.jpg';
function Detail({open, onClose , item , type}) {

    const detailConfig = {
        'fournisseur' : [
            {key : 'nom' , label : 'Nom'},
            {key : 'adresse' , label : 'Adresse'},
            {key : 'pays' , label : 'Pays'},
            {key : 'telephone' , label : 'Téléphone'},
            {key : 'email' , label : 'Email'},
            {key : 'modeLivraison' , label : 'Mode de Livraison'},
        
        ],
        'produit' : [
            {key : 'nom' , label : 'Nom'},
            {key : 'prix' , label : 'Prix'},
            {key : 'quantiteDisponible' , label : 'Quantité Disponible'},
            {key : 'seuilStock' , label : 'Seuil de Stock'},
            {key : 'description' , label : 'Description'},
            {key : 'fournisseur' , label : 'Fournisseur'},
            {key : 'entrepot' , label : 'Entrepôt'},
        ],
        'entrepot' : [
            {key : 'nom' , label : 'Nom'},
            {key : 'adresse' , label : 'Adresse'},
            {key : 'capaciteMaximale' , label : 'Capacité maximale'},
            {key : 'quantiteActuelle' , label : 'Quantite Actuelle'},
            {key : 'localisationGeographique' , label : 'Localisation Géographique'},
        ],
        'clients': [
            {key: 'nom', label: 'Nom'},
            {key: 'adresse', label: 'Adresse'},
            {key: 'telephone', label: 'Téléphone'},
            {key: 'montantImpayee', label: 'Montant Impayé'}
        ]
    }
    const fields = detailConfig[type] || [];
  return (
    
    <Modal
    open = {open} 
    onClose = {onClose}
    sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center'  }}
   
    >
        <Box sx={{ 
            backgroundImage : `url(${DetailBG})` ,
            backgroundSize : 'cover' ,
            backgroundPosition : 'center' ,
            p: 3,
            border : '2px solid var(--accent1)' ,
            borderRadius: 2 ,
            width :'normal' ,
            display : 'flex' ,
            flexDirection : 'column' ,
            alignItems : 'space-between' ,
            gap : 2
                 }}>
           <Box
           sx={{  
            display : 'flex' ,
             flexDirection : 'row' ,
              alignItems : 'center' ,
               gap : 2}}
           >
            <Box
            width={'200px'}
            height={'200px'}
            borderRadius={'8px'}
            overflow={'hidden'}
            border = '2px solid var(--accent1)'
            >
                {item?.image && (<img src={item.image} alt={item.nom || 'Image'} style={{   width :'100%', height :'100%' , objectFit : 'cover' }} />)}
            </Box>
            
            <Stack
            spacing={1}
            >
                {/* <Typography sx={{fontFamily : 'Inter' , fontSize : '22px' , fontWeight : '600'}}> ID : #{item.id ?? 'N/A'}</Typography> */}
                {item ? (
                    fields.map((field) => (
                        <Typography key={field.key}>
                            <span className='detail-label' style={{marginRight: 8 }}>{field.label}:</span>
                            <span className='detail-value'>{item[field.key] ?? 'N/A'}</span>
                        </Typography>
                    ))
                ) : (
                    <Typography color='error'>Aucune donnée à afficher.</Typography>
                )}
                
            </Stack>
            </Box>
            <Button onClick={onClose} variant='contained' sx={{
                mt : 2 ,
                mr:2,
                alignSelf : 'center',
                bgcolor : 'var(--accent1)',
                color : 'var(--bg)',
                fontWeight : '600',
                fontFamily : 'Inter , sans-serif',
                '&:hover' : {
                    bgcolor : 'var(--accent2)',
                    }
            }} >Fermer</Button>
            
        </Box>

    </Modal>
    
  )
}

export default Detail