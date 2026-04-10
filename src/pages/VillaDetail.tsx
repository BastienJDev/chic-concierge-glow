import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { villas } from "@/data/villas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { ArrowLeft, Users, BedDouble, Bath, Check, Minus, Plus } from "lucide-react";
import FrenchSeparator from "@/components/FrenchSeparator";

const VillaDetail = () => {
  const { id } = useParams();
  const villa = villas.find((v) => v.id === id);

  const [nights, setNights] = useState(3);
  const [selectedSupplements, setSelectedSupplements] = useState<string[]>([]);

  const toggleSupplement = (supId: string) => {
    setSelectedSupplements((prev) =>
      prev.includes(supId) ? prev.filter((s) => s !== supId) : [...prev, supId]
    );
  };

  const pricing = useMemo(() => {
    if (!villa) return { base: 0, supplementsTotal: 0, total: 0 };
    const base = villa.pricePerNight * nights;
    const supplementsTotal = villa.supplements
      .filter((s) => selectedSupplements.includes(s.id))
      .reduce((sum, s) => sum + s.pricePerNight * nights, 0);
    return { base, supplementsTotal, total: base + supplementsTotal };
  }, [villa, nights, selectedSupplements]);

  if (!villa) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-foreground mb-4">Villa introuvable</h1>
          <Link to="/#villas" className="text-primary text-sm font-body hover:underline">
            ← Retour aux hébergements
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero image */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={villa.image}
          alt={villa.name}
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container mx-auto">
            <Link
              to="/#villas"
              className="inline-flex items-center gap-2 text-xs font-body tracking-luxury uppercase text-foreground/70 hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft size={14} /> Retour aux hébergements
            </Link>
            <h1 className="font-heading text-4xl md:text-6xl font-light text-foreground">
              {villa.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-12">
            {/* Stats */}
            <div className="flex gap-8 flex-wrap">
              {[
                { icon: Users, label: "Voyageurs", value: `${villa.guests} pers.` },
                { icon: BedDouble, label: "Chambres", value: `${villa.bedrooms}` },
                { icon: Bath, label: "Salles de bain", value: `${villa.bathrooms}` },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <stat.icon size={18} className="text-primary" />
                  <div>
                    <p className="text-xs font-body font-light tracking-luxury uppercase text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="font-heading text-lg text-foreground">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <FrenchSeparator />

            {/* Description */}
            <div>
              <h2 className="font-heading text-2xl font-light text-foreground mb-4">
                À propos
              </h2>
              <p className="font-body text-sm font-light leading-loose text-muted-foreground">
                {villa.longDescription}
              </p>
            </div>

            {/* Features */}
            <div>
              <h2 className="font-heading text-2xl font-light text-foreground mb-6">
                Équipements
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {villa.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check size={14} className="text-primary flex-shrink-0" />
                    <span className="font-body text-sm font-light text-muted-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Price simulator */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-border/50 p-8 bg-card">
              <h3 className="font-heading text-2xl font-light text-foreground mb-2">
                Simulateur de prix
              </h3>
              <p className="text-xs font-body font-light text-muted-foreground mb-8">
                Estimez le coût de votre séjour
              </p>

              {/* Nights */}
              <div className="mb-8">
                <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-3">
                  Nombre de nuits
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setNights(Math.max(1, nights - 1))}
                    className="w-10 h-10 border border-border/50 flex items-center justify-center text-foreground hover:border-primary/50 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-heading text-2xl text-foreground w-12 text-center">
                    {nights}
                  </span>
                  <button
                    onClick={() => setNights(nights + 1)}
                    className="w-10 h-10 border border-border/50 flex items-center justify-center text-foreground hover:border-primary/50 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Supplements */}
              <div className="mb-8">
                <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-3">
                  Suppléments
                </label>
                <div className="space-y-3">
                  {villa.supplements.map((sup) => (
                    <button
                      key={sup.id}
                      onClick={() => toggleSupplement(sup.id)}
                      className={`w-full text-left p-4 border transition-colors ${
                        selectedSupplements.includes(sup.id)
                          ? "border-primary/50 bg-primary/5"
                          : "border-border/50 hover:border-border"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-body text-sm font-light text-foreground">
                          {sup.label}
                        </span>
                        <span className="font-body text-xs text-primary">
                          +{sup.pricePerNight}€/nuit
                        </span>
                      </div>
                      <p className="font-body text-xs font-light text-muted-foreground mt-1">
                        {sup.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-border/50 pt-6 space-y-3">
                <div className="flex justify-between font-body text-sm font-light text-muted-foreground">
                  <span>Hébergement ({nights} nuit{nights > 1 ? "s" : ""})</span>
                  <span>{pricing.base}€</span>
                </div>
                {pricing.supplementsTotal > 0 && (
                  <div className="flex justify-between font-body text-sm font-light text-muted-foreground">
                    <span>Suppléments</span>
                    <span>{pricing.supplementsTotal}€</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-3 border-t border-border/30">
                  <span className="font-heading text-lg text-foreground">Total</span>
                  <span className="font-heading text-2xl text-gold-gradient">{pricing.total}€</span>
                </div>
              </div>

              <div className="mt-8 border-t border-border/50 pt-6">
                <BookingForm
                  villaName={villa.name}
                  nights={nights}
                  total={pricing.total}
                  supplements={villa.supplements
                    .filter((s) => selectedSupplements.includes(s.id))
                    .map((s) => s.label)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VillaDetail;
