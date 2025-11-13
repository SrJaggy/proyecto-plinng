import React from 'react'

export default function () {
  return (
    <div className='p-5 md:flex max-w-2xl mx-auto'>
        <div className='container flex justify-center align-middle gap-2 mb-5 items-center'>
            <img src="/public/images/heart.svg" alt="" className='h-8 w-8'/>
            <p className='font-bold'>For those who do more with less</p>
        </div>
        <div className='flex gap-1.5 text-[11px] justify-center items-center'>
            <div> 
                <img src="/public/images/testimonial-image-1.avif" alt="" />
            </div>
            <div>
                <div>
                    <p> <span className='font-bold '>Ana Sabrina</span> +40% website traffic</p>
                    <p className='text-[11px]'>“6.5K views on a single reel. Not sure what kind of magic you’re doing — but I’m in!”</p>
                </div>
            </div>
        
        </div>
    </div>
    
  )
}
