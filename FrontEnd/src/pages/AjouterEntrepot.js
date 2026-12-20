import {  Box,TextField ,Select,IconButton , Typography,Button,FormControl, InputLabel , MenuItem , Input, TextareaAutosize} from '@mui/material'
import React, { useState } from 'react'
import UploadIcon from '@mui/icons-material/Upload';
function AjouterEntrepot() {
  const url = 'http://127.0.0.1:8000/api/entrepots/';
  const [formData, setFormData] = useState({
    "nom": "",
    "adresse": "",
    "capaciteMaximale": null,
    "quantiteActuelle": null,
    "localisationGeographique": "",
    "image": null
});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    const numericFields = new Set(['capaciteMaximale','quantiteActuelle']);
    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      if (key === 'image') {
        if (value instanceof File) {
          formDataToSend.append('image', value);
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
    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formDataToSend,
      });
      if (!response.ok) {
        let serverMessage = '';
        try {
          const err = await response.json();
          serverMessage = typeof err === 'object' ? JSON.stringify(err) : String(err);
        } catch (_) {}
        throw new Error(serverMessage || "Echec de l'ajout de l'entrepot !");
      }
      alert('🎉 Entrepôt ajouté avec succès! 🎉');
    } catch (error) {
      console.log(error);
      alert(`❌ Erreur lors de l'ajout de l'entrepôt !\n${error?.message ?? ''}`);
    }
  };
  return (
    <Box
      component={'form'}
      onSubmit={handleSubmit}
      mr='20px'
      ml='20px'
      mt={'40px'}
      width={'100%'}
      display={'flex'}
      flexDirection={'column'}
      alignItems={'center'}
      gap={'20px'}
    >
      {/* titre */}
      <Typography variant='h5' color='var(--accent1)'>
        Ajouter un Nouvel Entrepot
      </Typography>
      {/* Nom de l'entrepot */}
  <TextField className='tf' label="Nom de l'entrepot" name='nom' value={formData.nom} onChange={handleChange} />
      {/* Adresse */}
      <TextField className='tf' label='Adresse' name='adresse' value={formData.adresse} onChange={handleChange} />
      {/* Capacité Maximale */}
      <TextField className='tf' label='Capacité Maximale' name='capaciteMaximale' value={formData.capaciteMaximale} onChange={handleChange} type='number' />
      {/* Quantité Actuelle */}
      <TextField className='tf' label='Quantité Actuelle' name='quantiteActuelle' value={formData.quantiteActuelle} onChange={handleChange} type='number' />
      {/* Localisation Géographique */}
      <TextField className='tf' label='Localisation Géographique' name='localisationGeographique' value={formData.localisationGeographique} onChange={handleChange} />
      {/* Image */}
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
          {!formData.image && <UploadIcon sx={{ fontSize: 40 }} />}
          <Input type='file' accept='image/*' onChange={handleImageChange} sx={{ display: 'none' }} />
        </IconButton>
      </Box>
      <Button variant='contained' type='submit' className='btn-br'>Ajouter</Button>
    </Box>
  );
}

export default AjouterEntrepot;