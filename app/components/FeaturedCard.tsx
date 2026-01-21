import Image from "next/image";

interface FeaturedCardProps {
  ImgUrl: string;
  name: string;
  desc: string;
}

const FeaturedCard = ({ ImgUrl, name, desc }: FeaturedCardProps) => {
  return (
    <div
      className="
      flex flex-col lg:flex-row
      gap-6 lg:gap-15
      max-w-full
      items-center lg:items-start
    "
    >
      <Image
        src={ImgUrl}
        alt={name}
        width={475}
        height={475}
        className="
          rounded-xl
          w-70 h-70
          md:w-90 md:h-90
          lg:w-118.75 lg:h-118.75
          object-cover
          shrink-0
        "
      />

      <div
        className="
        flex flex-col gap-4
        text-center lg:text-left
        flex-1
      "
      >
        <p
          className="
          text-[#00FFFF]
          font-bold
          text-[1.375rem]
          md:text-[1.625rem]
          lg:text-[1.875rem]
        "
        >
          {name}
        </p>

        <p
          className="
          text-[#FFFFFF]
          font-medium
          text-[1.125rem]
          md:text-[1.25rem]
          lg:text-[1.5rem]
          leading-[1.8]
        "
        >
          {desc}
        </p>
      </div>
    </div>
  );
};

export default FeaturedCard;
