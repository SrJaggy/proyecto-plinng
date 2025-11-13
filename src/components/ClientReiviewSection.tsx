
import ClientReviewsCard from './ClientReviewsCard'
import ButtonCTA from './common/ButtonCTA'

export default function ClientReiviewSection() {
  return (
    <div className='bg-amber-50 p-5 rounded-4xl my-10 md:p-20'>
        <h2 className='text-2xl font-calSans text-center md:text-[40px] max-w-[700px] mx-auto md:mb-10'>Businesses like yours are already saving time and gaining visibility</h2>
        <div className='flex gap-10'>
          <ClientReviewsCard />
          <ClientReviewsCard />
        </div>
        
        <div className='flex  justify-center gap-5'>
            <button className='rounded-full  w-10  h-10 border border-gray-300 text-[20px]'>&lt;</button>
            <button className='rounded-full  w-10  h-10 border border-gray-300 text-[20px]'>&gt;</button>
        </div>
        <div className='flex justify-center mt-5'>
            <ButtonCTA className="px-12">I want these results!</ButtonCTA>
        </div>
        
    </div>
  )
}
