import type { ReactNode } from "react"
import { twMerge } from "tailwind-merge"


type ButtonCTAProps = {
  children: ReactNode
  className?: string
}


export default function ButtonCTA({children, className}: ButtonCTAProps) {
  return (
    
        <button className={twMerge("bg-primary px-20 py-3.5 relative align-center font-bold rounded-full hover:bg-black hover:text-white hover:scale-105 transition-all duration-400 ease-in-out", className)}>{children}</button>
  )
}
