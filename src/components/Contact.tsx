import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Contact
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-light text-foreground mb-4">
            Parlons de <span className="italic text-gold-gradient">votre projet</span>
          </h2>
          <p className="font-body text-sm font-light text-muted-foreground max-w-lg mx-auto">
            Vous souhaitez confier la gestion de votre bien à une équipe de confiance ?
            Contactez-nous pour un accompagnement personnalisé.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Phone,
              label: "Téléphone",
              value: "+33 6 00 00 00 00",
              href: "tel:+33600000000",
            },
            {
              icon: Mail,
              label: "Email",
              value: "contact@pgh.fr",
              href: "mailto:contact@pgh.fr",
            },
            {
              icon: MapPin,
              label: "Adresse",
              value: "France",
              href: "#",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center text-center py-10 border border-border/50 hover:border-primary/30 transition-colors duration-500 group"
            >
              <item.icon
                size={20}
                className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300"
              />
              <p className="font-body text-xs tracking-luxury uppercase text-muted-foreground mb-2">
                {item.label}
              </p>
              <p className="font-body text-sm font-light text-foreground">
                {item.value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
