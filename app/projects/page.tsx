import Image from "next/image";

const ProjectsPage = () => {
  const projects = [
    {
      number: "01",
      title: "The Royal Danish Ballet",
      description:
        "A Copenhagen institution to discover the beauty of the dark, dry audacity of Dan Harryan.",
      image: "/assets/project-1.png",
    },
    {
      number: "02",
      title: "Hedi Silmane",
      description:
        "A beautiful investigation inside the Hedi Silmane work and vision.",
      image: "/assets/project-2.png",
    },
    {
      number: "03",
      title: "Tadao Ando",
      description:
        "A poetic & strong interview with the world-famous Tadao Ando.",
      image: "/assets/project-3.png",
    },
    {
      number: "04",
      title: "Musical Orchester",
      description: "The life of Vladimir Krulovitsky.",
      image: "/assets/project-4.png",
    },
  ];

  return (
    <div className="bg-[#F1F7F5] text-black font-sans min-h-screen py-30 px-8">
      {/* Top Heading Section */}
      <div className="text-center mb-20">
        <h2 className="text-xl md:text-2xl font-medium tracking-widest uppercase">
          Projects
        </h2>
        <p className="text-sm tracking-widest text-gray-500">
          IT&apos;S TOP NOTCH QUALITY AND EXCEPTIONAL SERVICE
        </p>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Project 1 */}
        <div className="bg-black relative overflow-hidden h-[500px]">
          <Image
            src={projects[0].image}
            alt={projects[0].title}
            layout="fill"
            objectFit="cover"
            className="w-full h-full opacity-60 transition-opacity duration-300 hover:opacity-100"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
            <h3 className="text-3xl font-bold mb-2">{projects[0].number}</h3>
            <h4 className="text-xl font-bold mb-1">
              {projects[0].title}
            </h4>
            <p className="text-sm">{projects[0].description}</p>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-black relative overflow-hidden h-[500px]">
          <Image
            src={projects[1].image}
            alt={projects[1].title}
            layout="fill"
            objectFit="cover"
            className="w-full h-full opacity-60 transition-opacity duration-300 hover:opacity-100"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
            <h3 className="text-3xl font-bold mb-2">{projects[1].number}</h3>
            <h4 className="text-xl font-bold mb-1">
              {projects[1].title}
            </h4>
            <p className="text-sm">{projects[1].description}</p>
          </div>
        </div>

        {/* Project 3 */}
        <div className="bg-black relative overflow-hidden h-[500px] md:h-auto">
          <Image
            src={projects[2].image}
            alt={projects[2].title}
            width={800}
            height={600}
            layout="responsive"
            className="w-full h-auto opacity-60 transition-opacity duration-300 hover:opacity-100"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
            <h3 className="text-3xl font-bold mb-2">{projects[2].number}</h3>
            <h4 className="text-xl font-bold mb-1">
              {projects[2].title}
            </h4>
            <p className="text-sm">{projects[2].description}</p>
          </div>
        </div>

        {/* Project 4 */}
        <div className="bg-black relative overflow-hidden h-[500px] md:h-auto">
          <Image
            src={projects[3].image}
            alt={projects[3].title}
            width={800}
            height={600}
            layout="responsive"
            className="w-full h-auto opacity-60 transition-opacity duration-300 hover:opacity-100"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
            <h3 className="text-3xl font-bold mb-2">{projects[3].number}</h3>
            <h4 className="text-xl font-bold mb-1">
              {projects[3].title}
            </h4>
            <p className="text-sm">{projects[3].description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;