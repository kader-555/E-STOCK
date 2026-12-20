import {  Box,TextField ,Select,IconButton , Typography,Button,FormControl, InputLabel , MenuItem , Input, TextareaAutosize} from '@mui/material'
import React, { useState } from 'react'
import useFetch from '../data/useFetch'
import UploadIcon from '../assets/icons/addImage.png';
function AjouterProduit() {
  const url = 'http://127.0.0.1:8000/api/produits/'
  const fournisseursUrl = 'http://127.0.0.1:8000/api/fournisseurs/'
  const entrepotsUrl = 'http://127.0.0.1:8000/api/entrepots/'
  const {data: fournisseurs} = useFetch(fournisseursUrl)
  const {data: entrepots} = useFetch(entrepotsUrl)
    const [formData , setFormData] = useState({
    "nom": "",
    "prix": null,
    "quantiteDisponible": null,
    "seuilStock": null,
    "description": "",
    "image": null,
    "fournisseur": null,
    "entrepot": null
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
      const numericFields = new Set(['prix','quantiteDisponible','seuilStock']);
      Object.keys(formData).forEach(key => {
        const value = formData[key];
        if (key === 'image') {
          if (value instanceof File) {
            formDataToSend.append(key, value);
          }
        } else if (value !== null && value !== undefined && String(value).trim() !== '') {
          if (numericFields.has(key)) {
            const num = Number(value);
            if (!Number.isNaN(num)) {
              formDataToSend.append(key, num);
            }
          } else {
            formDataToSend.append(key, value);
          }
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
          throw new Error(serverMessage || "Echec de l'ajout du produit !");
        }
        alert('🎉 Produit ajouté avec succès! 🎉')
      }catch (error) {
        console.log(error)
        alert("❌ Erreur lors de l'ajout du produit !")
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
      Ajouter un Nouveau Produit
        </Typography>
       {/* Nom du produit */}
       <TextField className='tf' label= "Nom du Produit"  name = 'nom' value = {formData.nom} onChange = {handleChange}/>
       {/* prix */}
       <TextField className='tf' label= "Prix"  name = 'prix' type = "number" value = {formData.prix} onChange = {handleChange}/>
       {/* quantité disponible */}
       <TextField className='tf' label= "Quantité Disponible"  name = 'quantiteDisponible' type = "number" value = {formData.quantiteDisponible} onChange = {handleChange}/>
       {/* seuilStock*/}
       <TextField  className='tf'label= "Seuil de Stock"  name = 'seuilStock' type='number' value = {formData.seuilStock} onChange = {handleChange}/>
       {/* description */}
       <FormControl sx={{width : '450px'}}>
         <TextareaAutosize minRows={4}  placeholder='description...' className='textArea' label= "Description" name = 'description' value = {formData.description} onChange = {handleChange}/>
       </FormControl>
      
       {/* Fournisseur selector  */}
       <FormControl fullWidth className='tf'> 
          <InputLabel>Fournisseur</InputLabel>
          <Select name = 'fournisseur' value = {formData.fournisseur} onChange = {handleChange}> 
            {(Array.isArray(fournisseurs) ? fournisseurs : []).map(f => (
              <MenuItem key={f.id} value={f.id}>{f.nom ?? `Fournisseur ${f.id}`}</MenuItem>
            ))}
          </Select>
       </FormControl>
       {/* Entrepot selector */}
       <FormControl fullWidth  className='tf'> 
          <InputLabel>Entrepôt</InputLabel>
          <Select name = 'entrepot' value = {formData.entrepot} onChange = {handleChange}> 
            {(Array.isArray(entrepots) ? entrepots : []).map(e => (
              <MenuItem key={e.id} value={e.id}>{e.nom ?? `Entrepôt ${e.id}`}</MenuItem>
            ))}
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
          <Input type="file" accept="image/*" onChange={handleImageChange} sx={{ display: 'none' }} />
        </IconButton>
       </Box>
       <Button variant='contained' type='submit' className='btn-br'>Ajouter</Button>
    </Box>

  )
}

export default AjouterProduit