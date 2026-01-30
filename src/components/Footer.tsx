const Footer = () => {
  return (
    <footer className="mt-14 pb-8 text-center animate-fade-in-up" style={{ animationDelay: "600ms" }}>
      <div className="inline-flex items-center gap-3">
        <div className="h-px w-12 bg-gradient-to-r from-transparent via-primary/40 to-accent/40" />
        <p className="text-sm text-gradient font-semibold">
          Learn & grow together 🌱
        </p>
        <div className="h-px w-12 bg-gradient-to-l from-transparent via-accent/40 to-primary/40" />
      </div>
    </footer>
  );
};

export default Footer;
