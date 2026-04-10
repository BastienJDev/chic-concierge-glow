import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { villas } from "@/data/villas";
import { Search, Users, Euro, BedDouble, Bath } from "lucide-react";

const Villas = () => {
  const [search, setSearch] = useState("");
  const [minGuests, setMinGuests] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const filtered = useMemo(() => {
    return villas.filter((v) => {
      const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.description.toLowerCase().includes(search.toLowerCase());
      const matchesGuests = v.guests >= minGuests;
      const matchesPrice = v.pricePerNight <= maxPrice;
      return matchesSearch && matchesGuests && matchesPrice;
    });
  }, [search, minGuests, maxPrice]);

  return (
    <section id="villas" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Nos hébergements
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-light text-foreground">
            Des propriétés <span className="italic text-gold-gradient">d'exception</span>
          </h2>
        </div>

        {/* Search & Filters */}
        <div className="max-w-4xl mx-auto mb-16 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher une villa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card border border-border/50 text-foreground text-sm font-body font-light pl-11 pr-4 py-3 focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/50"
            />
          </div>
          <div className="relative">
            <Users size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <select
              value={minGuests}
              onChange={(e) => setMinGuests(Number(e.target.value))}
              className="bg-card border border-border/50 text-foreground text-sm font-body font-light pl-11 pr-8 py-3 appearance-none focus:outline-none focus:border-primary/50 transition-colors"
            >
              <option value={0}>Voyageurs</option>
              <option value={2}>2+ pers.</option>
              <option value={4}>4+ pers.</option>
              <option value={8}>8+ pers.</option>
              <option value={10}>10+ pers.</option>
            </select>
          </div>
          <div className="relative">
            <Euro size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="bg-card border border-border/50 text-foreground text-sm font-body font-light pl-11 pr-8 py-3 appearance-none focus:outline-none focus:border-primary/50 transition-colors"
            >
              <option value={1000}>Budget max</option>
              <option value={300}>≤ 300€/nuit</option>
              <option value={500}>≤ 500€/nuit</option>
              <option value={700}>≤ 700€/nuit</option>
              <option value={1000}>≤ 1000€/nuit</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filtered.map((villa) => (
            <Link
              key={villa.id}
              to={`/villas/${villa.id}`}
              className="group block"
            >
              <div className="aspect-[4/3] overflow-hidden mb-5">
                <img
                  src={villa.image}
                  alt={villa.name}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-heading text-xl font-light text-foreground group-hover:text-primary transition-colors">
                  {villa.name}
                </h3>
                <span className="text-sm font-body font-light text-primary whitespace-nowrap ml-4">
                  {villa.pricePerNight}€<span className="text-muted-foreground">/nuit</span>
                </span>
              </div>
              <p className="font-body text-xs font-light text-muted-foreground mb-3 line-clamp-2">
                {villa.description}
              </p>
              <div className="flex gap-4 text-xs font-body font-light text-muted-foreground/70">
                <span className="flex items-center gap-1"><Users size={12} className="text-primary" />{villa.guests} pers.</span>
                <span className="flex items-center gap-1"><BedDouble size={12} className="text-primary" />{villa.bedrooms} ch.</span>
                <span className="flex items-center gap-1"><Bath size={12} className="text-primary" />{villa.bathrooms} sdb.</span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center font-body text-sm text-muted-foreground mt-8">
            Aucune villa ne correspond à vos critères.
          </p>
        )}
      </div>
    </section>
  );
};

export default Villas;
