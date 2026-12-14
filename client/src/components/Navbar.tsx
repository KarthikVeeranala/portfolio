import { useEffect, useState } from "react";
import { Menu, X, Linkedin, Github, Mail, Instagram, Youtube } from "lucide-react";
import { ItchIoIcon } from "./ItchIoIcon";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "home" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "career" },
  { id: "skills", label: "skills" },
  { id: "certifications", label: "certifications" },
  { id: "about", label: "about" },
  { id: "contact", label: "contact" }
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/karthikveeranala",
    icon: Linkedin,
    label: "in"
  },
  {
    name: "GitHub",
    href: "https://github.com/karthikveeranala",
    icon: Github,
    label: "gh"
  },
  {
    name: "Gmail",
    href: "mailto:veeranalakarthik@gmail.com",
    icon: Mail,
    label: "gm"
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/karthikkkk.v/",
    icon: Instagram,
    label: "ig"
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@karthikkkk.v",
    icon: Youtube,
    label: "yt"
  },
  {
    name: "itch.io",
    href: "https://karthikkkkv.itch.io/",
    icon: ItchIoIcon,
    label: "itch"
  }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-20% 0px -60% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#101012] border-b-[12px] border-[#9e0b0b] shadow-xl">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Left: Brand Monogram / Title (Stark White matching banner) */}
        <button
          onClick={() => scrollToSection("hero")}
          className="text-left focus:outline-none transition-transform hover:scale-[1.02] flex items-center gap-2"
          aria-label="Karthik V Home"
        >
          <span className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-white">
            KARTHIK V
          </span>
        </button>

        {/* Center: Desktop Navigation Links (lowercase Archivo) */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Desktop Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-bold tracking-normal transition-colors lowercase cursor-pointer relative py-1 ${
                  isActive ? "text-white" : "text-[#a1a1aa] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#9e0b0b]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Social Icon Buttons (Velvet Crimson rounded squares) */}
        <div className="hidden sm:flex items-center gap-2">
          {SOCIAL_LINKS.map((soc) => {
            const Icon = soc.icon;
            return (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-[#9e0b0b] hover:bg-[#bf1515] text-white rounded-md transition-all shadow-sm hover:-translate-y-0.5"
                title={soc.name}
                aria-label={soc.name}
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:bg-[#27272a] bg-[#1a1a1e] rounded-md transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#101012] border-t border-[#27272a] px-4 py-4 space-y-2 shadow-2xl">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#27272a]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-left px-3 py-2 rounded font-bold text-sm lowercase transition-colors ${
                  activeSection === item.id
                    ? "bg-[#9e0b0b] text-white"
                    : "text-[#a1a1aa] hover:text-white hover:bg-[#1a1a1e]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Social Icons */}
          <div className="flex items-center justify-center gap-3 pt-2">
            {SOCIAL_LINKS.map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-[#9e0b0b] text-white rounded-md"
                  aria-label={soc.name}
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
