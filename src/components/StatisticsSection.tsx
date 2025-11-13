import ButtonCTA from "./common/ButtonCTA";

export default function StatisticsSection() {
  return (
    <div className="py-10 md:my-20 md:px-10 px-5 text-center  border-10 border-secundary/15 md:border-20 rounded-3xl md:flex items-end justify-between">
      <div className="md:max-w-2/5 md:text-left">
        <h2 className=" text-[40px] leading-11 font-calSans md:text-[78px] md:leading-[78px] ">
          Save <br />
          up to <br />
          <img
            src="public/images/lila-arroe.svg"
            alt=""
            className="w-10 h-10 md:w-12 md:h-12 inline mr-1 rounded-full p-2.5 border-2 border-secundary"
            aria-hidden="true"
          ></img>
          97%
        </h2>
        <p className="w-46 md:w-full mx-auto py-5">
          Get everything a €2.000/month agency offers, for just{" "}
          <span className="font-bold">€97/month.</span>
        </p>

        <div className="flex justify-center md:justify-normal">
          <ButtonCTA className="px-12">See how it works</ButtonCTA>
        </div>
        <p className="mt-5">
          No setup fees. <span className="font-bold">Cancel anytime.</span>
        </p>
      </div>

      <div className="md:max-w-3/5">
        <div className="flex gap-2.5 items-end">
          <div className="mt-5 flex-1 break-word">
            <h4 className="text-[12px] mb-2">€2.000 /month</h4>
            <div className="bg-primary w-full h-35 md:h-90 rounded-2xl"></div>
          </div>
          <div className="mt-5 flex-1 break-word">
            <h4 className="text-[12px] mb-2">€800 /month</h4>
            <div className="bg-primary w-full h-25 md:h-45 rounded-2xl"></div>
          </div>
          <div className="mt-5 flex-1 break-word">
            <h4 className="text-[12px] mb-2">€500 /month</h4>
            <div className="bg-primary w-full h-18 md:h-24 rounded-2xl"></div>
          </div>
          <div className="mt-5 flex-1 break-word">
            <img src="public/images/logo-footer.svg" alt="" />
            <h4 className="text-[12px] my-2">€97/month</h4>
            <div className="bg-secundary w-full h-8 rounded-2xl"></div>
          </div>
        </div>

        <div className="flex gap-1">
          <p className="text-[10px] mt-2 break-word flex-1 text-center">
            Marketing agency
          </p>
          <p className="text-[10px] mt-2 break-word flex-1">
            Partial hire (freelancer or contractor)
          </p>
          <p className="text-[10px] mt-2 break-word flex-1">
            Separete tools (SEO, Social, email , analytics)
          </p>
          <p className="text-[10px] mt-2 break-word flex-1 font-bold">
            Our all-in-one solution
          </p>
        </div>
      </div>
    </div>
  );
}
