import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/hero_video2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-width section-padding text-white">
        <div className="flex flex-col md:flex-row items-start justify-between md:space-x-8">
          {/* Left Text */}
          <div className="flex flex-col mb-8 md:mb-0">
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
              Waving dreams
            </h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="w-30 h-1 bg-white md:w-50" />
              <h2 className="text-4xl md:text-7xl font-semibold">Into reality</h2>
            </div>
          </div>
          
          {/* Right Text */}
          <div className="flex-1 md:mt-24">
            <p className="text-xl md:text-2xl text-white/90 max-w-lg">
              Exceptional Construction, Interior Design, and Maintenance Services Across Nigeria.
            </p>
          </div>
        </div>

        
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;