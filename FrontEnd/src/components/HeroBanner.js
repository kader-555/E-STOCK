import React from 'react';
import { Box , Typography ,Button} from '@mui/material';
import HeroBannerImg from '../assets/images/Hero-Banner.png';
// WhatsApp number in international format, digits only
const whatsapp = process.env.REACT_APP_WHATSAPP_NUMBER;
const contactUrl = whatsapp
  ? `https://wa.me/${whatsapp}`
  : 'https://www.linkedin.com/in/mouhamed-abdelkader-7b02682b2';
function HeroBanner() {
  return (
    <Box
    position = 'relative'
    
    p = '30px'
    mt = '40px'
    sx={{backgroundColor : "transparent"}}
    mb = '10px'
    >
        <Typography id='Title' className = "typo"
          sx={{
             fontSize: {
      xs: "18px",  // Extra small: 0px - 600px
      sm: "22px",  // Small: 600px - 900px
      md: "30px",  // Medium: 900px - 1200px
      lg: "40px",  // Large: 1200px - 1536px
      xl: "50px",  // Extra large: 1536px and above
    },
    fontFamily : 'Inter' ,
    fontWeight : '800'
          }}
        >
            E-Stock : Gerez Facilement,<br/> Reussissez Rapidement !
        </Typography>
         <Typography width='350px' mt='20px' mb='20px' className="typo">
  Bienvenue sur E-Stock !<strong> Gérez vos produits, fournisseurs, clients et entrepôts</strong> en toute simplicité.
  <strong>Suivez</strong> vos stocks en temps réel,<strong> optimisez </strong>vos commandes et prenez le contrôle de votre gestion.
  <strong>Commencez dès maintenant</strong> à booster la performance de votre entreprise avec <strong>E-Stock !</strong>
</Typography>
        <Button variant = "contained"  sx={{
            width : "280px",
            height : '40px',
            backgroundColor : "var(--brilliant_content)" ,
            fontWeight : "700",
            fontSize  :"16px",
            // '&:hover' :{
            //   bgcolor : 'var(-accent1)'
            // }
             }} 
             onClick={() => window.open(contactUrl, '_blank')} >Contactez-Nous</Button>
        <img src={HeroBannerImg} alt=" Banner" className="hero-banner-img" />
        <Typography sx={{
            color : "var(--accent2)",
            fontSize: {
                
                sm: "80px",  // Small: 600px - 900px
                md: "100px",  // Medium: 900px - 1200px
                lg: "150px",  // Large: 1200px - 1536px
                xl: "200px",  // Extra large: 1536px and above
            },
            display : {
              xs : 'none',
              sm: 'block'
            
            }, 
            fontWeight : 900,
            opacity : '8%',
            letterSpacing : '-2px',
            fontFamily : "Inter"
        }}>E-STOCK</Typography>
    </Box>
  )
}

export default HeroBanner
