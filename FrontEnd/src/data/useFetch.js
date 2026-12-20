import React,{useState, useEffect} from 'react'

function useFetch(url) {
    const [data,setData] = useState([]);
    const[loading,setLoading] = useState(false);
    const[error,setError] = useState(null);

    useEffect(()=>{
    setLoading(true)
fetch(url).then(res=>{
    
    if (!res.ok) {
        throw new Error('faild to fetch the data !');
    }
    return res.json();
}).then(
    (response) =>{
       setData(Array.isArray(response.results) ? response.results : []);
       setLoading(false)
    }
).catch(
(error)=>{
    setError(error.message);
    setLoading(false)
}
)
    },[url])

  return {data,error,loading}
}
  


export default useFetch