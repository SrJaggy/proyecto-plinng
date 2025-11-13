import ButtonCTA from "./common/ButtonCTA";


export default function HeroBanner() {
  return ( 
    <div className='relative bg-[url(public/images/Header1_37aa3b.avif)] bg-cover h-screen px-8 bg-position-[center_top_30%] bg-no-repeat rounded-b-4xl'>
        <div className="absolute inset-0 bg-black/30 rounded-b-4xl md:hidden" ></div>
        <div className=" mx-auto  pt-32 md:pt-28 max-w-7xl h-full flex flex-col md:justify-center">
            <div className=" relative z-10 text-white">
                <h1 className="text-white font-calSans text-[42px] md:text-[70px] text-center md:text-left leading-12 md:leading-[70px] ">All your marketing...<br/>in one <span className="text-primary">Plinng</span>!</h1>
                <div className="text-center md:text-left max-w-xl">
                  <p className=" my-5 font-bold md:mt-14">Plinng is the all-in-one marketing assistant for small businesses.</p>
                <p className="font-bold max-w-2xl">Create posts, manage your website, reply to reviews, and grow your local presence — <span className="text-primary">all from one simple app.</span></p>
                </div>   
            </div>
            <div className="flex md:block justify-center mt-14">
          <ButtonCTA>
            Get started Now
          </ButtonCTA>
        </div>

        <div className="md:flex md:items-center gap-5 md:mt-14">
           <div className="relative flex justify-center md:justify-normal my-3 gap-2">
            <img src="public/Images/review-star.svg" alt=""  className="h-5 w-5" />
            <img src="public/Images/review-star.svg" alt=""  className="h-5 w-5" />
            <img src="public/Images/review-star.svg" alt=""  className="h-5 w-5" />
            <img src="public/Images/review-star.svg" alt=""  className="h-5 w-5" />
            <img src="public/Images/review-star.svg" alt=""  className="h-5 w-5" />
        </div>
        <p className="text-white text-center relative font-bold">4.9 | 1,856 + reviews</p>
        </div>
          
       
        
        </div>
        
    </div>
  )
}
