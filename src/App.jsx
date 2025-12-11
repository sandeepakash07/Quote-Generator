import { use, useEffect, useState } from 'react';
export default function App(){
  const [data,setData]=useState(null);
  const [randomIndex,setRandomIndex]=useState(0);

  function getRandomIndex(length){
    return Math.floor(Math.random()*length);
  }

  const handleFetch=async()=>{
    const response=await fetch('https://dummyjson.com/quotes')
    const result=await response.json();
    setData(result);
  }

  useEffect(()=>{
    if(!data) handleFetch();
  },[data])

  useEffect(()=>{
    if(data){
      const index=getRandomIndex(data.quotes.length);
      setRandomIndex(index);
    }
  },[data])



  return(
    <div className='relative flex flex-col justify-center items-center h-[100vh] w-[100vw] bg-[url(https://images.unsplash.com/photo-1764418658842-997924ee31cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] bg-cover'>
      {!data
      ?
      <div>
        <h1 className='text-4xl text-white font-medium'>Loading</h1>
      </div>
      :
      <div className="card h-1/3 w-1/2 bg-white opacity-70 rounded-lg shadow-lg p-6 flex flex-col justify-evenly items-center">
        <h1 className='text-3xl font-bold mb-4 text-center'>Quote Generator</h1>
        <p className='text-xl font-medium  text-gray-900'>{data.quotes[randomIndex].quote}</p>
      </div>}
    </div>
  )
}