import ButtonCTA from "./common/ButtonCTA";


export default function BenefitsSection() {
  return (
    <div className="py-15">
        <h2 className=" text-3xl text-center font-calSans md:text-[40px]">More visibility for your business.
        <br />More time for you</h2>
        <p className="text-center mt-4">Plinng gets your marketing running smoothly: more presence, less effort, and zero tech stress.</p>
        <div className="flex flex-col py-5 md:flex-row max-w-7xl">
            <div className="py-5 text-center flex flex-col items-center ">
                <img src="/public/images/ventajas-icon-1.svg" alt="" className="w-10 h-10 mb-1" />
                <h3 className="mb-1.5 font-bold text-lg">Get your time back</h3>
                <p>Focus on what really matters while your marketing runs itself.</p>
            </div>
            <div className="py-5 text-center flex flex-col items-center ">
                <img src="/public/images/ventajas-icon-2.svg" alt="" className="w-10 h-10 mb-1" />
                <h3 className="mb-1.5 font-bold text-lg">Forget the tech stuff</h3>
                <p>Your website, tools, and updates — ready to go, no setup or headaches.</p>
            </div>
            <div className="py-5 text-center flex flex-col items-center ">
                <img src="/public/images/ventajas-icon-3.svg" alt="" className="w-10 h-10 mb-1" />
                <h3 className="mb-1.5 font-bold text-lg">More visibility, less hassle</h3>
                <p>Show up online effortlessly and keep your brand active without losing time (or patience).</p>
            </div>
        </div>
        <div className="w-full py-15">
            <div className="relative aspect-video">
                <iframe
                    className="rounded-2xl"
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/5WbEHaYXZy8?si=NUB1RTF7breIauvq" 
                    title="YouTube video player"  
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen>
                </iframe>
            </div>
        </div>
        <div>
            <p className="text-xl text-center py-5">Simplify your marketing. Run it with <span className="font-bold">Plinng.</span></p>
            <div className="flex justify-center">
                <ButtonCTA>
                    Get started Now
                </ButtonCTA>
            </div>
        </div>
    </div>
  )
}
