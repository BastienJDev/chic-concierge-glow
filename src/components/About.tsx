import FrenchSeparator from "@/components/FrenchSeparator";

const About = () => {
  return (
    <section id="apropos" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            À propos
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-light text-foreground mb-8">
            L'art de <span className="italic text-gold-gradient">l'accueil</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-6">
              Chez Premium Guest House, nous croyons que chaque séjour mérite une attention
              particulière. Notre équipe de professionnels passionnés met son expertise au
              service de propriétaires exigeants.
            </p>
            <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-8">
              De la gestion quotidienne à l'accueil des voyageurs, nous prenons en charge
              chaque aspect de votre location saisonnière avec le souci du détail qui fait
              toute la différence.
            </p>
            <FrenchSeparator />
          </div>

          <div className="grid grid-cols-2 gap-8">
            {[
              { number: "150+", label: "Biens gérés" },
              { number: "98%", label: "Satisfaction" },
              { number: "24/7", label: "Disponibilité" },
              { number: "5★", label: "Note moyenne" },
            ].map((stat) => (
              <div key={stat.label} className="text-center py-8 border border-border/50">
                <p className="font-heading text-3xl font-light text-gold-gradient mb-2">
                  {stat.number}
                </p>
                <p className="font-body text-xs font-light tracking-luxury uppercase text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
