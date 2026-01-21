import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative w-full bg-cover bg-no-repeat"
      style={{
        backgroundImage: "url('/images/HeroImg.png')",
        backgroundPosition: "65% center",
      }}
    >
      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-black/20" />

      <div className="relative max-w-360 mx-auto px-6 sm:px-10 lg:px-30 py-12 sm:py-16 lg:py-20 text-white">
        <div className="mb-6 sm:mb-8">
          <Image
            src="/images/logo.png"
            alt="Simplilearn"
            width={220}
            height={70}
            className="sm:w-65"
            priority
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <span className="inline-flex w-fit items-center justify-center bg-[#00FFFF] text-[#25286A] font-bold text-[16px] sm:text-[20px] px-4 py-2 rounded-md">
            Invite-Only
          </span>

          <span className="text-[16px] sm:text-[20px] font-medium text-[#00EFFF]">
            An Executive Roundtable · Lunch
          </span>
        </div>

        <h1 className="max-w-205 text-[28px] sm:text-[40px] lg:text-[56px] font-bold leading-[1.15] text-[#F5AB40]">
          The Skills That Matter Next:
          <br className="hidden sm:block" />
          Preparing Your Workforce
          <br className="hidden sm:block" />& Leaders for the AI Era
        </h1>

        <div className="mt-8 sm:mt-10 space-y-3 sm:space-y-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Image src="/images/calendar.png" alt="" width={20} height={20} />
            <span className="text-[16px] sm:text-[20px] font-bold">
              February 20, 2026
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Image src="/images/location.png" alt="" width={20} height={20} />
            <span className="text-[16px] sm:text-[20px] font-bold">
              Chamberlain’s Steak & Fish House, Dallas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
