import RsvpInlineForm from "./RsvpInlineForm";

const SubHero = () => {
  return (
    <section className="bg-white px-6 sm:px-10 lg:px-30 py-12 lg:py-16">
      <div className="max-w-300 mx-auto flex flex-col gap-10 sm:gap-12">
        <RsvpInlineForm />

        <p className="text-black text-[1.125rem] sm:text-[1.375rem] leading-relaxed">
          AI is accelerating change across every operational layer. Roles are
          shifting. Leadership models are collapsing and reforming. Frontline
          and mid-level managers will soon lead teams of people and intelligent
          agents.
        </p>

        <p className="text-black text-[1.125rem] sm:text-[1.375rem] leading-relaxed">
          But even the most advanced enterprises are asking the same question:
        </p>

        <h2
          className="
            text-black
            font-bold
            text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem]
            leading-tight
            text-left sm:text-center
            max-w-225
            mx-auto
          "
        >
          Which capabilities will matter most,
          <br className="hidden sm:block" />
          and how do we build them at scale?
        </h2>

        <p className="text-black text-[1.125rem] sm:text-[1.375rem] leading-relaxed">
          This invite-only roundtable gathers CHROs, CLOs, and enterprise
          workforce leaders for a candid, senior-level discussion on what’s
          coming next.
        </p>
      </div>
    </section>
  );
};

export default SubHero;
