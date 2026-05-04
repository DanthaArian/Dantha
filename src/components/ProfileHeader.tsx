import { User } from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  subtitle: string;
  bio: string;
}

const ProfileHeader = ({ name, subtitle, bio }: ProfileHeaderProps) => {
  return (
    <header className="flex flex-col items-center text-center mb-10 animate-fade-in-up">
      {/* Colorful avatar with gradient ring */}
      <div className="relative mb-8 animate-float">
        <div className="avatar-ring-gradient">
          <div className="w-28 h-28 md:w-32 md:h-32 avatar-inner overflow-hidden">
  <img 
    src="/3.png" 
    alt={name} 
    className="w-full h-full object-cover"
  />
</div>
        </div>
        {/* Decorative colorful glows */}
        <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 via-accent/15 to-transparent rounded-full blur-2xl -z-10" />
      </div>
      
      {/* Name with gradient */}
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient mb-2">
        {name}
      </h1>
      
      {/* Subtitle with colorful pill */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 mb-5">
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent animate-pulse" />
        <p className="text-sm font-semibold text-gradient-warm">
          {subtitle}
        </p>
      </div>
      
      {/* Bio */}
      <p className="text-base text-foreground/80 max-w-xs leading-relaxed font-medium">
        {bio}
      </p>
    </header>
  );
};

export default ProfileHeader;
