import Image from "next/image";

const About = () => {
  return (
    <section className="bg-[#F1F7F5] min-h-screen py-40">
        <div className="container mx-auto px-4 md:px-12">
        {/* Top Section: Company Overview with split layout */}
        <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
          {/* Left Side: Text Content */}
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Company Overview
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
               Founded in 2018, SAMMUV GLOBAL CONCEPT excels in delivering outstanding services to attain our customers&apos; satisfaction. Professionalism and excellent delivery are our cardinal focus. We understand and interpret our clients&apos; aesthetic and lifestyle needs, taking care of our customers&apos; needs especially on interior design, exterior design and space planning.
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="md:w-1/2 relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/assets/modern-house-exterior1.png"
              alt="Company overview"
              layout="fill"
              objectFit="cover"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Middle Section: Mission and Vision */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
            Mission and Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <Image
                src="/assets/floor-plan-1.png"
                alt="Our Mission"
                width={700}
                height={500}
                layout="responsive"
                className="rounded-md mb-6"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Mission</h3>
              <p className="text-gray-600 text-sm mb-4">
                To be the prominent provider of superior construction services by consistently improving the quality of our product to add value for clients through innovative foresight, integrity, and aggressive performance, and to serve with character and purpose that brings honor to God.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <Image
                src="/assets/floor-plan-2.png"
                alt="Our Vision"
                width={700}
                height={500}
                layout="responsive"
                className="rounded-md mb-6"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h3>
              <p className="text-gray-600 text-sm mb-4">
                To maintain the highest levels of professionalism, integrity, honesty, and fairness in our relationship with our suppliers, sub-contractors, professional associates, and customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;