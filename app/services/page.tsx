import React from "react";
import { FaHardHat, FaWrench, FaPaintRoller, FaCog, FaPaintBrush, FaTruck, FaHammer, FaHome, FaSatelliteDish } from "react-icons/fa";
import { GiSeahorse, GiFencer } from "react-icons/gi";
import { MdOutlineHomeRepairService, MdElectricalServices } from "react-icons/md";

const Services = () => {
  const services = [
    { title: "Architectural Designs", icon: FaHome },
    { title: "Building and General Construction", icon: FaHardHat },
    { title: "General Repairs and Maintenance", icon: FaWrench },
    { title: "General Home Finishing", icon: MdOutlineHomeRepairService },
    { title: "Interior & Exterior Decoration", icon: FaPaintRoller },
    { title: "Carpentry and Glazing", icon: GiSeahorse },
    { title: "Plumbing and Electrical Installations", icon: MdElectricalServices },
    { title: "Tiling and Floor Finishing", icon: FaHammer },
    { title: "Steel Works", icon: FaCog },
    { title: "Fencing and Roofing", icon: GiFencer },
    { title: "Paint Production", icon: FaPaintBrush },
    { title: "Solar and Satellite Installations", icon: FaSatelliteDish },
    { title: "General Suppliance", icon: FaTruck },
  ];

  return (
    <section className="bg-white min-h-screen py-30">
      <div className="container mx-auto px-4 md:px-12">
        <div className="mb-16 text-center">
          <h3 className="text-xl md:text-2xl font-medium tracking-widest uppercase">
            All Our Services
          </h3>
          <div className="py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-100 p-6 rounded-lg shadow-sm flex items-center space-x-4"
              >
                {/* Render the icon component dynamically */}
                <div className="flex-shrink-0 text-2xl text-green-700">
                  <service.icon />
                </div>
                <h4 className="text-lg font-semibold text-gray-900">
                  {service.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;