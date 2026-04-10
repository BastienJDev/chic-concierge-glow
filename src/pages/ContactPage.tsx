import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FrenchSeparator from "@/components/FrenchSeparator";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const contactInfo = [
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
  {
    icon: Clock,
    label: "Horaires",
    value: "24h/24 — 7j/7",
    href: "#",
  },
];

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message envoyé avec succès !", {
      description: "Nous reviendrons vers vous dans les plus brefs délais.",
    });
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-card">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Contact
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-light text-foreground mb-6">
            Parlons de{" "}
            <span className="italic text-gold-gradient">votre projet</span>
          </h1>
          <p className="font-body text-sm font-light leading-loose text-muted-foreground max-w-xl mx-auto">
            Vous souhaitez confier la gestion de votre bien à une équipe de
            confiance ? Contactez-nous pour un accompagnement personnalisé.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((item) => (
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

          {/* Formulaire */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <FrenchSeparator className="mx-auto mb-6" />
              <h2 className="font-heading text-3xl md:text-4xl font-light text-foreground mb-4">
                Envoyez-nous un{" "}
                <span className="italic text-gold-gradient">message</span>
              </h2>
              <p className="font-body text-sm font-light text-muted-foreground">
                Remplissez le formulaire ci-dessous et nous vous répondrons
                dans les plus brefs délais.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-xs tracking-luxury uppercase text-muted-foreground mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-card border border-border/50 text-foreground font-body text-sm font-light focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block font-body text-xs tracking-luxury uppercase text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-card border border-border/50 text-foreground font-body text-sm font-light focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="votre@email.fr"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-xs tracking-luxury uppercase text-muted-foreground mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-card border border-border/50 text-foreground font-body text-sm font-light focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="+33 6 00 00 00 00"
                  />
                </div>
                <div>
                  <label className="block font-body text-xs tracking-luxury uppercase text-muted-foreground mb-2">
                    Sujet
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-card border border-border/50 text-foreground font-body text-sm font-light focus:outline-none focus:border-primary/50 transition-colors"
                  >
                    <option value="">Choisir un sujet</option>
                    <option value="conciergerie">Conciergerie</option>
                    <option value="gestion">Gestion locative</option>
                    <option value="reservation">Réservation</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-body text-xs tracking-luxury uppercase text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border/50 text-foreground font-body text-sm font-light focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <div className="text-center pt-4">
                <button
                  type="submit"
                  className="px-12 py-4 border border-primary/40 text-xs font-body font-light tracking-luxury uppercase text-primary hover:bg-primary/10 transition-colors duration-500"
                >
                  Envoyer le message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
