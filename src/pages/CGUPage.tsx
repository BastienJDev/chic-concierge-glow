import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CGUPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-xs font-body font-light tracking-ultra uppercase text-primary mb-4">
            Mentions légales
          </p>
          <h1 className="font-heading text-3xl md:text-5xl font-light text-foreground mb-12">
            Conditions Générales d'Utilisation
          </h1>

          <div className="space-y-10 font-body text-sm font-light text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">1. Éditeur du site</h2>
              <p>
                Le site premiumguesthouse.fr est édité par Premium Guest House, société de conciergerie et de gestion locative de prestige, domiciliée à La Motte, Var (83). Directeur de publication : [Nom du responsable].
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">2. Hébergement</h2>
              <p>
                Le site est hébergé par [Nom de l'hébergeur], [Adresse], [Téléphone].
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">3. Accès au site</h2>
              <p>
                L'accès au site est gratuit. Les frais de connexion et d'équipement nécessaires à l'utilisation du site sont à la charge exclusive de l'utilisateur. Premium Guest House met tout en œuvre pour assurer la disponibilité du site, mais ne peut garantir un accès continu et ininterrompu.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">4. Propriété intellectuelle</h2>
              <p>
                L'ensemble des contenus présents sur le site (textes, images, logos, photographies, vidéos) sont la propriété exclusive de Premium Guest House ou de ses partenaires. Toute reproduction, représentation ou exploitation, même partielle, est strictement interdite sans autorisation préalable écrite.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">5. Données personnelles</h2>
              <p>
                Les informations collectées via les formulaires du site sont destinées exclusivement à Premium Guest House pour le traitement des demandes de réservation et de contact. Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour exercer ce droit, contactez-nous à : contact@premiumguesthouse.fr.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">6. Cookies</h2>
              <p>
                Le site peut utiliser des cookies pour améliorer l'expérience de navigation. L'utilisateur peut configurer son navigateur pour refuser les cookies. Cette configuration peut toutefois limiter certaines fonctionnalités du site.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">7. Limitation de responsabilité</h2>
              <p>
                Premium Guest House ne saurait être tenue responsable des dommages directs ou indirects résultant de l'utilisation du site ou de l'impossibilité d'y accéder. Les informations présentes sur le site sont fournies à titre indicatif et peuvent être modifiées à tout moment.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg text-foreground mb-3">8. Droit applicable</h2>
              <p>
                Les présentes CGU sont régies par le droit français. Tout litige relatif à l'utilisation du site sera soumis à la compétence exclusive des tribunaux de Draguignan.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CGUPage;
