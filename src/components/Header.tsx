import { NavLink } from "react-router-dom"
import ButtonCTA from "./common/ButtonCTA"

export default function Header() {
  return (

    

    <header className=" hidden md:block fixed top-0 left-0 right-0 z-50 px-4 py-6">
      <nav className="max-w-7xl mx-auto bg-white/50 backdrop-blur-md rounded-full shadow-lg px-8 py-5 flex justify-between">
      
        <img src="public/images/logo-footer.svg" alt="" className="w-[120px]" />
      
        
        <div className="hidden md:flex items-center  gap-8">
          <NavLink to="/how-it-works" className={({ isActive }) => 
          isActive ? 'text-secundary' : 'text-black hover:text-secundary'
        }>How it Works</NavLink>
          <NavLink to="/virtual-assistants" className={({ isActive }) => 
          isActive ? 'text-secundary' : 'text-black hover:text-secundary'
        }>Virtual Assitants</NavLink>
          <NavLink to="/pricing" className={({ isActive }) => 
          isActive ? 'text-secundary' : 'text-black hover:text-secundary'
        }>Pricing</NavLink>
          <NavLink to="/our-dna" className={({ isActive }) => 
          isActive ? 'text-secundary' : 'text-black hover:text-secundary'
        }>Our DNA</NavLink>
        </div>
        <ButtonCTA className="bg-transparent border border-primary px-10 py-2.5 hover:bg-primary hover:text-black">Try Plinng Now</ButtonCTA>
        
      </nav>
      
    </header>
    
  )
}
