const Stats = () => {
  const stats = [
    {
      number: "90%",
      label: "Repeat",
      sublabel: "Clients"
    },
    {
      number: "7+",
      label: "Years in",
      sublabel: "Business"
    },
    {
      number: "100+",
      label: "Projects",
      sublabel: "Delivered"
    },
    {
      number: "20+",
      label: "Team",
      sublabel: "Members"
    }
  ];

  return (
    <section className="py-8 bg-gradient-to-b from-white to-accent/20">
      <div className="container-width section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card flex flex-col items-center justify-center text-center fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-6xl md:text-7xl font-light text-foreground mb-2">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">
                <div>{stat.label}</div>
                <div>{stat.sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;