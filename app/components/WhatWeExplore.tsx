import ExploreCard from "./ExploreCard";

const WhatWeExplore = () => {
  return (
    <section className="bg-[#D2E1FF80] w-full">
      <div className="max-w-360 mx-auto px-6 sm:px-10 lg:px-30 py-10 sm:py-14 lg:py-20 flex flex-col gap-6 sm:gap-8">
        <h1 className="text-[#F5AB40] text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-tight">
          What We’ll Explore
        </h1>

        <p className="text-[16px] sm:text-[20px] lg:text-[25px] leading-snug max-w-3xl">
          The critical shifts every enterprise must plan for:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          <ExploreCard
            logoUrl="/images/history.png"
            title="Skills Decay"
            desc={["every 2–3 years", "faster for technical skills"]}
          />
          <ExploreCard
            logoUrl="/images/account_tree.png"
            title="Manager Role Shift"
            desc={["orchestrating", "people + AI agents"]}
          />
          <ExploreCard
            logoUrl="/images/analytics.png"
            title="Leaders + AI Co-Pilots"
            desc={["requires sensemaking", "and systems thinking"]}
          />
          <ExploreCard
            logoUrl="/images/verified_user.png"
            title="Frontline Capability"
            desc={["now depends", "on digital fluency"]}
          />
          <ExploreCard
            logoUrl="/images/flowsheet.png"
            title="Core Human Capabilities"
            desc={["analytical reasoning", "and scenario planning"]}
          />
          <ExploreCard
            logoUrl="/images/rocket_launch.png"
            title="Winning Organizations"
            desc={["predict skills", "ahead of demand"]}
          />
        </div>
      </div>
    </section>
  );
};

export default WhatWeExplore;
