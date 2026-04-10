import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FrenchSeparator from "@/components/FrenchSeparator";
import { Heart, Shield, Star, Users } from "lucide-react";

const values = [
  {
    icon: Star,
    title: "Excellence",
    description:
      "Nous visons l'excellence dans chaque détail, de la préparation des logements à l'accueil des voyageurs.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Notre passion pour l'hospitalité guide chacune de nos actions et se ressent dans chaque interaction.",
  },
  {
    icon: Shield,
    title: "Confiance",
    description:
      "Transparence et fiabilité sont au cœur de notre relation avec les propriétaires et les voyageurs.",
  },
  {
    icon: Users,
    title: "Proximité",
    description:
      "Une équipe à taille humaine, disponible et à l'écoute, pour un accompagnement véritablement personnalisé.",
  },
];

const stats = [
  { number: "150+", label: "Biens gérés" },
  { number: "98%", label: "Satisfaction" },
  { number: "24/7", label: "Disponibilité" },
  { number: "5★", label: "Note moyenne" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-card">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            À propos
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-light text-foreground mb-6">
            L'art de{" "}
            <span className="italic text-gold-gradient">l'accueil</span>
          </h1>
          <p className="font-body text-sm font-light leading-loose text-muted-foreground max-w-xl mx-auto">
            Depuis notre création, nous mettons notre expertise au service de
            propriétaires exigeants qui souhaitent offrir le meilleur à leurs
            voyageurs.
          </p>
        </div>
      </section>

      {/* Notre histoire */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <FrenchSeparator className="mb-6" />
              <h2 className="font-heading text-3xl md:text-4xl font-light text-foreground mb-6">
                Notre <span className="italic text-gold-gradient">histoire</span>
              </h2>
              <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-6">
                Chez Premium Guest House, nous croyons que chaque séjour mérite
                une attention particulière. Notre équipe de professionnels
                passionnés met son expertise au service de propriétaires
                exigeants.
              </p>
              <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-6">
                De la gestion quotidienne à l'accueil des voyageurs, nous prenons
                en charge chaque aspect de votre location saisonnière avec le
                souci du détail qui fait toute la différence.
              </p>
              <p className="font-body text-sm font-light leading-loose text-muted-foreground">
                Notre approche allie tradition de l'hospitalité française et
                innovation technologique pour garantir une gestion optimale et
                des revenus maximisés.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center py-10 border border-border/50 hover:border-primary/30 transition-colors duration-500"
                >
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

      {/* Nos valeurs */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
              Ce qui nous anime
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-light text-foreground">
              Nos <span className="italic text-gold-gradient">valeurs</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center py-10 px-6 border border-border/50 hover:border-primary/30 transition-colors duration-500 group"
              >
                <value.icon
                  size={24}
                  className="mx-auto text-primary mb-6 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="font-heading text-xl font-light text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-sm font-light leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <FrenchSeparator className="mx-auto mb-8" />
          <h2 className="font-heading text-3xl md:text-4xl font-light text-foreground mb-6">
            Notre <span className="italic text-gold-gradient">engagement</span>
          </h2>
          <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-6">
            Chaque propriété que nous gérons est traitée comme si c'était la
            nôtre. Nous nous engageons à maintenir les plus hauts standards de
            qualité, à maximiser vos revenus et à garantir la satisfaction
            totale de vos voyageurs.
          </p>
          <p className="font-body text-sm font-light leading-loose text-muted-foreground mb-10">
            Notre équipe est disponible 24h/24, 7j/7 pour répondre à toute
            demande et assurer un séjour sans souci.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 border border-primary/40 text-xs font-body font-light tracking-luxury uppercase text-primary hover:bg-primary/10 transition-colors duration-500"
          >
            Nous rejoindre
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
