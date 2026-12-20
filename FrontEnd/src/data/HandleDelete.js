import React from 'react'

async function HandleDelete(url,id) {
 try {
    const base = url.endsWith('/') ? url : `${url}/`;
    const target = `${base}${id}/`;
    const response = await fetch(target,{
        method : 'DELETE',
        headers : {
            'Accept' : 'application/json'
        },
        mode: 'cors'
    });

    if(!response.ok){
        let serverMessage = '';
        try {
            const err = await response.json();
            serverMessage = typeof err === 'object' ? JSON.stringify(err) : String(err);
        } catch (_) {}
        throw new Error(serverMessage || 'cant delete this item');
    }
    console.log('deleted :' , target )
    return true ; 
 }catch (error){
   throw new Error(error.message)
 }
}



export default HandleDelete