import { Instagram, Linkedin, Youtube, Mail, Globe } from "lucide-react";
import ProfileHeader from "@/components/ProfileHeader";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import ParticleBackground from "@/components/ParticleBackground";

// WhatsApp Icon
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// TikTok Icon
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Index = () => {
  const links = {
    whatsapp: "https://wa.me/6285609205193",
    tiktok: "https://www.tiktok.com/@danthaarian",
    instagram: "https://www.instagram.com/danthaarian/",
    linkedin: "https://www.linkedin.com/in/dantha-arianvasya/",
    portfolio: "https://drive.google.com/file/d/150YyWTgf3PA2n46OuPj9tXpiuXde-MUn/view?usp=sharing",
    email: "mailto:danthabkl2020@gmail.com",
  };

  return (
    <div className="min-h-screen bg-gradient-page flex flex-col relative overflow-hidden">
      <ParticleBackground />
      <ThemeToggle />
      
      {/* Decorative Blobs */}
      <div className="absolute top-20 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-40 -right-32 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-20 left-1/4 w-48 h-48 bg-[hsl(180_70%_50%/0.15)] rounded-full blur-3xl animate-blob animation-delay-4000" />
      
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative z-10">
        <div className="w-full max-w-sm">
          <ProfileHeader
            name="M Dantha Arianvasya"
            subtitle="Public Speaker | Creatorpreneur"
            bio="Lifelong learner, faithful in small things 👨‍💻"
          />

          <nav className="flex flex-col gap-4">
            {/* WhatsApp */}
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="link-button link-button-whatsapp glow-pulse animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              <WhatsAppIcon className="w-6 h-6" />
              <span>Collaboration</span>
            </a>

            {/* Portfolio */}
            <a
              href={links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="link-button link-button-portfolio animate-fade-in-up"
              style={{ animationDelay: "200ms" }}
            >
              <Globe className="w-5 h-5" />
              <span>Creative Portfolio</span>
            </a>

            {/* TikTok */}
            <a
              href={links.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="link-button link-button-tiktok animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              <TikTokIcon className="w-5 h-5" />
              <span>Dantha on TikTok</span>
            </a>

            {/* Instagram */}
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-button link-button-instagram animate-fade-in-up"
              style={{ animationDelay: "400ms" }}
            >
              <Instagram className="w-5 h-5" />
              <span>Dantha on Instagram</span>
            </a>

            {/* LinkedIn */}
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-button link-button-linkedin animate-fade-in-up"
              style={{ animationDelay: "500ms" }}
            >
              <Linkedin className="w-5 h-5" />
              <span>Dantha on LinkedIn</span>
            </a>

            {/* Email */}
            <a
              href={links.email}
              className="link-button link-button-email animate-fade-in-up"
              style={{ animationDelay: "600ms" }}
            >
              <Mail className="w-5 h-5" />
              <span>Email Me</span>
            </a>
          </nav>

          <Footer />
        </div>
      </main>
    </div>
  );
};

export default Index;