import serviceAccueil from "@/assets/service-accueil.jpg";
import serviceConciergerie from "@/assets/service-conciergerie.jpg";
import serviceGestion from "@/assets/service-gestion.jpg";
import FrenchSeparator from "@/components/FrenchSeparator";

const services = [
  {
    title: "Conciergerie",
    description:
      "Un service sur-mesure pour vos voyageurs : accueil personnalisé, recommandations locales, et disponibilité 7j/7 pour une expérience inoubliable.",
    image: serviceConciergerie,
  },
  {
    title: "Accueil & Hébergement",
    description:
      "Préparation soignée de vos logements, linge de qualité hôtelière, produits d'accueil premium. Chaque détail est pensé pour sublimer le séjour.",
    image: serviceAccueil,
  },
  {
    title: "Gestion Locative Courte Durée",
    description:
      "Optimisation de vos revenus locatifs, gestion des réservations, coordination des prestataires. Votre bien entre des mains expertes.",
    image: serviceGestion,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Nos services
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-light text-foreground">
            Une prise en charge<br />
            <span className="italic text-gold-gradient">complète & raffinée</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group relative overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <FrenchSeparator className="mb-4" />
              <h3 className="font-heading text-2xl font-light text-foreground mb-3">
                {service.title}
              </h3>
              <p className="font-body text-sm font-light leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
