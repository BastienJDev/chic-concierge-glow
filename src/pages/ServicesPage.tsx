import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FrenchSeparator from "@/components/FrenchSeparator";
import serviceAccueil from "@/assets/service-accueil.jpg";
import serviceConciergerie from "@/assets/service-conciergerie.jpg";
import serviceGestion from "@/assets/service-gestion.jpg";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Conciergerie",
    subtitle: "Un service sur-mesure pour chaque voyageur",
    description:
      "Notre service de conciergerie haut de gamme accompagne vos voyageurs avant, pendant et après leur séjour. Nous créons une expérience personnalisée qui transforme chaque visite en souvenir inoubliable.",
    image: serviceConciergerie,
    features: [
      "Accueil personnalisé et remise des clés",
      "Recommandations locales sur-mesure",
      "Disponibilité 7j/7 pour vos voyageurs",
      "Gestion des demandes spéciales",
      "Coordination de services additionnels",
      "Communication multilingue",
    ],
  },
  {
    title: "Accueil & Hébergement",
    subtitle: "Le souci du détail à chaque instant",
    description:
      "Nous préparons chaque logement avec une attention méticuleuse aux détails. Du linge de qualité hôtelière aux produits d'accueil premium, tout est pensé pour offrir une expérience cinq étoiles.",
    image: serviceAccueil,
    features: [
      "Linge de lit et serviettes haut de gamme",
      "Produits d'accueil premium",
      "Ménage professionnel entre chaque séjour",
      "Vérification qualité systématique",
      "Décoration soignée et mise en ambiance",
      "Kit de bienvenue personnalisable",
    ],
  },
  {
    title: "Gestion Locative Courte Durée",
    subtitle: "Optimisez vos revenus en toute sérénité",
    description:
      "Confiez-nous la gestion complète de votre bien. De l'annonce à la facturation, nous prenons en charge chaque aspect de votre location saisonnière pour maximiser vos revenus.",
    image: serviceGestion,
    features: [
      "Création et optimisation des annonces",
      "Gestion des réservations multi-plateformes",
      "Tarification dynamique intelligente",
      "Coordination des prestataires",
      "Reporting financier mensuel",
      "Conseil en aménagement et décoration",
    ],
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-card">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Nos services
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-light text-foreground mb-6">
            Une prise en charge{" "}
            <span className="italic text-gold-gradient">complète & raffinée</span>
          </h1>
          <p className="font-body text-sm font-light leading-loose text-muted-foreground max-w-xl mx-auto">
            Découvrez l'ensemble de nos prestations pensées pour sublimer votre
            bien et offrir une expérience d'exception à vos voyageurs.
          </p>
        </div>
      </section>

      {/* Services détaillés */}
      {services.map((service, i) => (
        <section
          key={service.title}
          className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-background" : "bg-card"}`}
        >
          <div className="container mx-auto px-6 max-w-6xl">
            <div
              className={`grid md:grid-cols-2 gap-16 items-center ${
                i % 2 !== 0 ? "md:[direction:rtl]" : ""
              }`}
            >
              <div className="overflow-hidden" style={{ direction: "ltr" }}>
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-[400px] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div style={{ direction: "ltr" }}>
                <FrenchSeparator className="mb-6" />
                <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-3">
                  {service.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-light text-foreground mb-6">
                  {service.title}
                </h2>
                <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-8">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-primary shrink-0" />
                      <span className="font-body text-sm font-light text-foreground/80">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="font-heading text-3xl md:text-4xl font-light text-foreground mb-6">
            Prêt à nous confier{" "}
            <span className="italic text-gold-gradient">votre bien ?</span>
          </h2>
          <p className="font-body text-sm font-light text-muted-foreground mb-10">
            Contactez-nous pour un accompagnement personnalisé et découvrez
            comment nous pouvons maximiser le potentiel de votre propriété.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 border border-primary/40 text-xs font-body font-light tracking-luxury uppercase text-primary hover:bg-primary/10 transition-colors duration-500"
          >
            Nous contacter
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
