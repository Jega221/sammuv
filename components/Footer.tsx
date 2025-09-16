import { Triangle, Facebook, Instagram, Twitter } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  const companyLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" }, 
    { name: "Project", href: "#projects" },
    { name: "Why us", href: "#why" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-emerald-800 text-white">
      <div className="container-width section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 srounded-sm flex items-center justify-center">
                <Image
                    src="/assets/logo.png"
                    alt="Sammuv Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                    />
              </div>
              <span className="text-2xl font-bold">Sammuv</span>
            </div>
            
            <div className="space-y-3 text-white/80">
              <p>No 450 ground floor 6th, Gwale</p>
              <p>LGA, kano, Kano State, Nigeria.</p>
            </div>

            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <nav className="space-y-3">
              {companyLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-white/80 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <div className="space-y-3 text-white/80">
              <p>+234 8808887777</p>
              <p>sammuvcare@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/60">
          <p>&copy; Sammuv 2025</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;