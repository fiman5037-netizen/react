import { useState } from 'react'


function App() {
  const [color, setcolor] = useState("olive")

  return (
      <div className='w-full h-screen duration-200'
       style={{backgroundColor:color}}>
        <div className='fixed flex flex-wrap justify-center 
       bottom-12 inset-x-2 px-2'>
         <div className='fixed flex flex-wrap justify-center 
       gap-3 shadow-lg  bg-white px-3 py-2 rounded-3xl'>
        <button  onClick={()=> setcolor("red")}  className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
         style={{background:"red"}}>
         red </button>
         <button onClick={()=> setcolor("green")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{background:"green"}}>green
         </button>
         <button  onClick={()=> setcolor("blue")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{background:"blue"}}>
         blue </button>
         <button  onClick={()=> setcolor("yellow")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
         style={{background:"yellow"}}>
         yellow </button>
         <button  onClick={()=> setcolor("purple")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{background:"purple"}}>
         purple</button>
         <button  onClick={()=> setcolor("lightblue")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
         style={{background:"lightblue"}}>
         lightblue </button>
         <button  onClick={()=> setcolor("lightpink")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{background:"lightpink"}}>
         lightpink </button>
         <button  onClick={()=> setcolor("grey")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{background:"grey"}}>
         grey </button>
         <button  onClick={()=> setcolor("black")} className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
          style={{background:"black"}}>
         black </button>
         <button  onClick={()=> setcolor("white")} className='outline-none px-4 py-1 rounded-full text-black shadow-lg'
          style={{background:"white"}}>
         white </button>
         </div></div></div>

      
  )
}

export default App
