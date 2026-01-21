import FeaturedCard from "./FeaturedCard";
import Image from "next/image";

const FeaturedSpeaker = () => {
  return (
    <section
      className="
      bg-linear-to-b from-[#1D4DF4] to-[#112D8E]
      py-12 md:py-16
      px-6 md:px-12 lg:px-30
      flex flex-col gap-16
      max-w-full
    "
    >
      <h1
        className="
        text-[#F5AB40]
        font-bold
        text-[2rem]
        md:text-[2.25rem]
        lg:text-[2.5rem]
      "
      >
        Featured Speakers
      </h1>

      <FeaturedCard
        ImgUrl="/images/RobLuaber.png"
        name="Rob Lauber"
        desc="Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald’s, leading learning and development across 37,000+ restaurants worldwide."
      />

      <FeaturedCard
        ImgUrl="/images/KrishnaKumar.png"
        name="Krishna Kumar"
        desc="Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. He brings a unique cross-enterprise view of workforce readiness in the AI era."
      />

      <FeaturedCard
        ImgUrl="/images/SudiptoMitra.png"
        name="Sudipto Mitra"
        desc="Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience helping enterprises navigate large-scale change across technology, operations, and talent."
      />

      <div
        className="
    relative w-full
    rounded-2xl
    overflow-hidden
  "
      >
        <Image
          src="/images/featured-bg.png"
          alt="Featured Background"
          fill
          className="object-cover"
          priority
        />

        <div
          className="
      relative
      p-6 md:p-10 lg:p-12
      flex flex-col
      gap-4
      justify-start
      min-h-65
      md:min-h-55
    "
        >
          <h2
            className="
        text-[#00FFFF]
        font-bold
        text-[1.375rem]
        md:text-[1.625rem]
        lg:text-[1.875rem]
      "
          >
            Additional Expert Perspectives
          </h2>

          <p
            className="
        text-[#FFFFFF]
        font-medium
        text-[1.125rem]
        md:text-[1.25rem]
        lg:text-[1.5rem]
        leading-[1.6]
        max-w-225
      "
          >
            Invited experts from leading consulting and enterprise learning
            organizations will contribute short perspectives, offering insight
            into how large organizations are evolving skills and leadership
            models in the AI era.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSpeaker;
