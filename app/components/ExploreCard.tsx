import Image from "next/image";

interface ExploreCardProps {
  logoUrl: string;
  title: string;
  desc: string[];
}

const ExploreCard = ({ logoUrl, title, desc }: ExploreCardProps) => {
  return (
    <div
      className="
        bg-white
        flex flex-col
        gap-5
        rounded-2xl
        px-6 py-6
        sm:px-8 sm:py-7
        lg:px-12 lg:py-8
      "
    >
      <div className="flex gap-4 items-center">
        <Image
          src={logoUrl}
          alt=""
          width={48}
          height={48}
          className="shrink-0"
        />

        <h3 className="font-bold text-[18px] sm:text-[20px] lg:text-[24px]">
          {title}
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        {desc.map((line, index) => (
          <p
            key={index}
            className="
              text-[14px]
              sm:text-[16px]
              lg:text-[22px]
              leading-relaxed
            "
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ExploreCard;
