import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-pgh-transparent.png";

const Hero = () => {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Villa de luxe"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <img
          src={logo}
          alt="Premium Guest House"
          className="h-32 md:h-44 mx-auto mb-10 animate-fade-in-slow"
        />
        <div className="flex items-center justify-center gap-0 mx-auto mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="w-5 h-[2px] bg-[hsl(220,80%,45%)]" />
          <div className="w-6 h-[2px] bg-white" />
          <div className="w-5 h-[2px] bg-[hsl(0,70%,45%)]" />
        </div>
        <h1
          className="font-heading text-4xl md:text-6xl font-light text-foreground mb-6 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          L'excellence au service<br />
          <span className="text-gold-gradient italic">de votre hospitalité</span>
        </h1>
        <p
          className="text-xs md:text-sm font-body font-light tracking-luxury uppercase text-muted-foreground mb-10 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.8s" }}
        >
          Conciergerie premium
        </p>
        <a
          href="#services"
          className="inline-block border border-primary text-primary text-xs tracking-luxury uppercase px-10 py-4 font-body font-normal hover:bg-primary/10 transition-all duration-500 opacity-0 animate-fade-in"
          style={{ animationDelay: "1s" }}
        >
          Découvrir nos services
        </a>
      </div>
    </section>
  );
};

export default Hero;
