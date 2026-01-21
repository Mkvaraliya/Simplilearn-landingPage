import Image from "next/image";
import RsvpInlineForm from "./RsvpInlineForm";

const Curtain = () => {
  return (
    <section className="bg-white px-6 sm:px-10 lg:px-30 py-16 lg:py-24">
      <div className="max-w-350 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <Image
              src="/images/chess.png"
              alt="Chess illustration"
              width={520}
              height={520}
              className="w-65 sm:w-90 lg:w-130 h-auto"
            />
          </div>

          <div className="order-2 lg:order-1">
            <h2
              className="
                text-[#F5AB40]
                font-bold
                text-[2rem]
                sm:text-[2.25rem]
                lg:text-[2.75rem]
                leading-tight
                mb-8
              "
            >
              Go behind the curtain with real
              <br className="hidden sm:block" />
              examples and high-scale insights
            </h2>

            <p className="text-black text-[1.25rem] sm:text-[1.375rem] font-medium mb-6">
              You’ll walk away with:
            </p>

            <ul className="space-y-6">
              {[
                "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
                "Insights from high-scale operating environments including the former CLO of McDonald’s on what truly scales and what breaks under pressure.",
                "Signals for where capability gaps may already be forming in your organization.",
                "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
                "Actionable insights you can take straight into your next exec meeting.",
              ].map((item, index) => (
                <li key={index} className="flex gap-4">
                  <span className="w-0.75 bg-[#F5AB40] rounded-full mt-1" />
                  <p className="text-black text-[1rem] sm:text-[1.125rem] leading-7">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RsvpInlineForm />
      </div>
    </section>
  );
};

export default Curtain;
