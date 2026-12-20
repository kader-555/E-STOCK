import {  Box,TextField ,Select,IconButton , Typography,Button,FormControl, InputLabel , MenuItem , Input} from '@mui/material'
import React, { useState } from 'react'
import UploadIcon from '../assets/icons/addImage.png';
function AjouterFournisseur() {
  const url = 'http://127.0.0.1:8000/api/fournisseurs/'
    const [formData , setFormData] = useState({
    "nom": "",
    "adresse": "",
    "pays": "",
    "telephone": "",
    "email": "",
    "modeLivraison": "",
    "image": null
});
    // handle change of element input 
    const handleChange = (e)=>{
      const {name , value} = e.target
      setFormData((prev)=>({...prev, [name] : value}))
    }
    // handle change of Image 
    const handleImageChange = (e)=>{
      const file = e.target.files[0];
      setFormData((prev)=>({...prev, image : file}))
    }
    // handle submit 
    const handleSubmit = async (e)  =>  {
      e.preventDefault()
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        const value = formData[key];
        if (key === 'image') {
          if (value instanceof File) {
            formDataToSend.append(key, value);
          }
        } else if (value !== null && value !== undefined && String(value).trim() !== '') {
          formDataToSend.append(key, value);
        }
      });
      try{
        const response = await fetch(url,{
          method : 'POST' ,
          body : formDataToSend,
        })
        if( !response.ok ) {
          let serverMessage = '';
          try {
            const err = await response.json();
            serverMessage = typeof err === 'object' ? JSON.stringify(err) : String(err);
          } catch (_) {}
          throw new Error(serverMessage || "Echec de l'ajout du fournisseur !");
        }
        alert('🎉 Fournisseur ajouté avec succès! 🎉')
      }catch (error) {
        console.log(error)
        alert("❌ Erreur lors de l'ajout du fournisseur !")
      }

    }
  return (
    <Box
    component={'form'}
    onSubmit={handleSubmit}
    mr = '20px'
    ml = '20px'
    mt={'40px'}
    width={'100%'}
    display={'flex'}
    flexDirection={'column'}
    alignItems={'center'}
    gap={'20px'}
    >
      
        {/* titre */}
        <Typography variant='h5' color ='var(--accent1)'>
      Ajouter un Nouveau Fournisseur
        </Typography>
       {/* Nom du fournisseur */}
       <TextField className='tf' label= "Nom du fournisseur"  name = 'nom' value = {formData.nom} onChange = {handleChange} required  FormLabelProps={{ required: false }}/>
       {/* email */}
       <TextField className='tf' label= "Email"  name = 'email' type = "email" value = {formData.email} onChange = {handleChange} required  FormLabelProps={{ required: false }}/>
       {/* adresse */}
       <TextField className='tf' label= "Adresse"  name = 'adresse' value = {formData.adresse} onChange = {handleChange} required  FormLabelProps={{ required: false }}/>
       {/* pays*/}
       <TextField  className='tf'label= "Pays"  name = 'pays' value = {formData.pays} onChange = {handleChange} required  FormLabelProps={{ required: false }}/>
       {/* telephone */}
       <TextField  className='tf' label= "Numéro du téléphone"  name = 'telephone' value = {formData.telephone} onChange = {handleChange} required  FormLabelProps={{ required: false }}/>
       {/* mode livraison selector  */}
       <FormControl fullWidth className='tf'> 
          <InputLabel>Mode Livraison</InputLabel>
          <Select name = 'modeLivraison' value = {formData.modeLivraison} onChange = {handleChange} required  FormLabelProps={{ required: false }}> 
            <MenuItem value = 'Livraison à domicile'>Livraison à domicile</MenuItem>
            <MenuItem value = 'Point relais'>Point relais</MenuItem>
            <MenuItem value = 'Click & Collect (retrait en magasin)'>Click & Collect (retrait en magasin)</MenuItem>
            </Select>
       </FormControl>
       
       {/* image  */}
       <Box>
        <IconButton
          component={'label'}
          sx={{
            width: 120,
            height: 120,
            borderRadius: 2,
            border: '1px dashed var(--accent1)',
            bgcolor: '#f5f5f5',
            backgroundImage: formData.image ? `url(${URL.createObjectURL(formData.image)})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            color: 'var(--accent1)'
          }}
        >
          {!formData.image && <img src  = {UploadIcon} alt='UploadIcon' width = '70px' height={'70px'}/>}
          <Input type="file" accept="image/*" onChange={handleImageChange} sx={{ display: 'none' }}/>
        </IconButton>
       </Box>
       <Button variant='contained' type='submit' className = 'btn-br'>Ajouter</Button>
    </Box>

  )
}

export default AjouterFournisseur