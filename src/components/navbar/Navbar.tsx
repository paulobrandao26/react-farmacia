import { Link } from "react-router-dom"

function Navbar(){
return(
          <div className='w-full flex justify-center py-10 bg-[#0d5c3a] text-white'>
             <div className = 'container flex justify-between text-lg  mx-19 font-bold'>
               <Link to='/home' className="text-4xl font-bold">Farmacia Vida</Link>
             
                <div className='flex gap-7 font-bold text-4xl '>

               <Link to='/categorias' className="hover:underline">Categorias</Link>
               <Link to='/categorias/nova' className='hover:underline'>Cadastrar Categorias</Link>
             
             </div>
       </div>
    </div>
    )
  }
  
  

export default Navbar