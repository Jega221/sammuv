"use client";
import Image from "next/image";

const Services = () => {
  const services = [
    {
      title: "Architectural Design",
      description: "Custom concepts tailored to your vision.",
      image: "/assets/architectural-design.png",
    },
    {
      title: "Interior & Exterior Decoration", 
      description: "Designs that blend beauty and function.",
      image: "/assets/interior-decoration.png",
    },
    {
      title: "Specialized Installations",
      description: "Solar, CCTV, and more.",
      image: "/assets/specialized-installations.png",
    },
    {
      title: "General Construction",
      description: "From foundations to finishing, done right.",
      image: "/assets/general-construction.png",
    }
  ];

  return (
    <section className="py-20 bg-[#F1F7F5]">
      <div className="container-width section-padding">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Featured Services</h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl bg-white shadow-sm fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold mb-1 text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>
                <div className="relative w-full h-auto">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={500}
                    height={500}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;