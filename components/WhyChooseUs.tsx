import { Shield, Lightbulb, CheckCircle, Award } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Integrity",
      description: "We do what is right and we keep our promises.",
      icon: Shield,
    },
    {
      title: "Innovation", 
      description: "We find the best way forward by collaborating and applying our expertise.",
      icon: Lightbulb,
    },
    {
      title: "Client Satisfaction",
      description: "We listen to our clients and stand behind our work to ensure trust.",
      icon: CheckCircle,
    },
    {
      title: "Expert Guidance",
      description: "Our team provides well-researched proposals to create long-term value.",
      icon: Award,
    }
  ];

  return (
    <section className="py-20 bg-[#F1F7F5]">
      <div className="container-width section-padding">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Why <br/>Choose Us</h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Our commitment to excellence drives everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-white shadow-sm fade-in flex flex-col items-start"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <reason.icon className={`w-6 h-6 text-green-500`} />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-4">
                {reason.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;