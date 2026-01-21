import React from "react";

type AgendaCardProps = {
  title: React.ReactNode;
  speaker: string;
  description: string;
};

const AgendaCard = ({ title, speaker, description }: AgendaCardProps) => {
  return (
    <div
      className="
        bg-white
        rounded-2xl
        p-6 sm:p-8 lg:p-10
        flex flex-col
        gap-4
      "
    >
      <div className="min-h-16 lg:min-h-24">
        <h2
          className="
            text-[#1D4DF4]
            font-bold
            text-[1.25rem]
            sm:text-[1.375rem]
            lg:text-[1.5rem]
            leading-tight
          "
        >
          {title}
        </h2>
      </div>

      <div className="min-h-8 lg:min-h-16">
        <p
          className="
            text-black
            font-bold
            text-[1.125rem]
            lg:text-[1.25rem]
          "
        >
          {speaker}
        </p>
      </div>

      <p
        className="
          text-black
          text-[1.125rem]
          lg:text-[1.25rem]
          leading-7 lg:leading-8
        "
      >
        {description}
      </p>
    </div>
  );
};

export default AgendaCard;
