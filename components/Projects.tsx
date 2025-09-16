"use client";
import { useState } from "react";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Modern Interior Design",
      description: "Exceptional Construction, Interior Design early phase of drawings.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Interior Design"
    },
    {
      id: 2,
      title: "Commercial Construction",
      description: "Work with clients in the early phase of drawings.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Construction"
    },
    {
      id: 3,
      title: "Commercial Construction",
      description: "Work with clients in the early phase of drawings.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Construction"
    },
    {
      id: 4,
      title: "Modern Interior Design",
      description: "Exceptional Construction, Interior Design early phase of drawings.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Interior Design"
    },
  ];

  return (
    <section className="py-20 bg-accent/10">
      <div className="container-width section-padding">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-foreground">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Where professionalism and excellent delivery are the cardinal focus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden shadow-lg scale-on-hover fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="mb-2">
                  <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-sm rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-white/90 leading-relaxed">{project.description}</p>
              </div>

              {hoveredProject === project.id && (
                <div className="absolute inset-0 bg-primary/10 transition-all duration-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;