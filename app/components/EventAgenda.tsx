import AgendaCard from "./AgendaCard";

const EventAgenda = () => {
  return (
    <section
      className="
        bg-[#00FFFF]
        px-6 sm:px-10 lg:px-30
        py-12 lg:py-16
      "
    >
      <h1
        className="
          text-[#1D4DF4]
          font-bold
          text-[1.75rem]
          sm:text-[2rem]
          lg:text-[2.5rem]
          mb-8 lg:mb-12
        "
      >
        Event Agenda
      </h1>

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6 lg:gap-10
        "
      >
        <AgendaCard
          title={<span>Welcome & Opening</span>}
          speaker="Sudipto Mitra, CRO Simplilearn"
          description="Why capability-building is now a board-level issue and what’s changing in the workforce landscape."
        />

        <AgendaCard
          title={
            <>
              <span className="block">Keynote:</span>
              <span className="block">
                What Enterprise Leaders Are Seeing on the Ground
              </span>
            </>
          }
          speaker="Rob Lauber, Former CLO McDonald’s"
          description="A grounded view of how AI and AI agents are reshaping work, workflows, and leadership across industries."
        />

        <AgendaCard
          title={
            <>
              <span className="block">Lunch & Executive</span>
              <span className="block">Conversation</span>
            </>
          }
          speaker="Industry Experts Invited"
          description="What large enterprise talent ecosystems are learning about capability-building at scale."
        />
      </div>
    </section>
  );
};

export default EventAgenda;
