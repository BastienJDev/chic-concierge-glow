import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CGVPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Conditions générales
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-light text-foreground mb-12">
            Conditions Générales de Vente
          </h1>

          <div className="space-y-10 font-body text-sm font-light text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">1. Objet</h2>
              <p>
                Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre Premium Guest House, société de conciergerie et de gestion locative, et ses clients dans le cadre de la réservation et de la location de villas et propriétés de prestige situées dans le Var.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">2. Réservation</h2>
              <p>
                Toute réservation est considérée comme ferme et définitive après réception d'un acompte de 30 % du montant total du séjour et confirmation écrite par Premium Guest House. Le solde est exigible 30 jours avant la date d'arrivée.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">3. Tarifs</h2>
              <p>
                Les tarifs sont indiqués en euros, toutes taxes comprises. Ils comprennent la location de la propriété pour la durée convenue. Les suppléments (petit-déjeuner, déjeuner, ménage quotidien) sont facturés en sus selon les tarifs en vigueur au moment de la réservation.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">4. Annulation</h2>
              <p>
                En cas d'annulation par le client plus de 60 jours avant l'arrivée, l'acompte est remboursé intégralement, déduction faite de frais de dossier de 50 €. Entre 60 et 30 jours, 50 % de l'acompte est retenu. Moins de 30 jours avant l'arrivée, l'intégralité de l'acompte est acquise à Premium Guest House.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">5. Arrivée et départ</h2>
              <p>
                Sauf accord contraire, l'arrivée s'effectue à partir de 16h00 et le départ avant 10h00. Un état des lieux est réalisé à l'arrivée et au départ. Tout dommage constaté sera facturé au client.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">6. Dépôt de garantie</h2>
              <p>
                Un dépôt de garantie de 2 000 € est demandé à l'arrivée, restitué dans un délai de 7 jours après le départ, déduction faite des éventuels dommages ou frais supplémentaires.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">7. Responsabilité</h2>
              <p>
                Premium Guest House s'engage à fournir un hébergement conforme à la description. La responsabilité de Premium Guest House ne saurait être engagée en cas de force majeure, d'événements imprévisibles ou indépendants de sa volonté.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">8. Droit applicable</h2>
              <p>
                Les présentes CGV sont soumises au droit français. Tout litige sera porté devant les tribunaux compétents du ressort de Draguignan.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CGVPage;
