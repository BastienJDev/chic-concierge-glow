import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarIcon, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "sonner";

interface BookingFormProps {
  villaName: string;
  nights: number;
  total: number;
  supplements: string[];
}

const BookingForm = ({ villaName, nights, total, supplements }: BookingFormProps) => {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut || !firstName || !lastName || !email || !phone) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Réservation envoyée avec succès !", {
        description: `Votre demande pour ${villaName} du ${format(checkIn, "dd/MM/yyyy")} au ${format(checkOut, "dd/MM/yyyy")} a bien été prise en compte. Nous vous contacterons sous 24h.`,
      });
    }, 1500);
  };

  const today = new Date();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h4 className="font-heading text-lg font-light text-foreground">Réserver ce séjour</h4>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
            Arrivée
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-body text-sm font-light border-border/50",
                  !checkIn && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-3 w-3" />
                {checkIn ? format(checkIn, "dd MMM yyyy", { locale: fr }) : "Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={(d) => {
                  setCheckIn(d);
                  if (d && (!checkOut || checkOut <= d)) {
                    const co = new Date(d);
                    co.setDate(co.getDate() + nights);
                    setCheckOut(co);
                  }
                }}
                disabled={(date) => date < today}
                initialFocus
                className="p-3 pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
            Départ
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-body text-sm font-light border-border/50",
                  !checkOut && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-3 w-3" />
                {checkOut ? format(checkOut, "dd MMM yyyy", { locale: fr }) : "Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) => date <= (checkIn || today)}
                initialFocus
                className="p-3 pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Guests */}
      <div>
        <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
          Nombre de voyageurs
        </label>
        <Input
          type="number"
          min={1}
          max={20}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="font-body text-sm font-light border-border/50"
        />
      </div>

      {/* Contact */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
            Prénom *
          </label>
          <Input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Jean"
            className="font-body text-sm font-light border-border/50"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
            Nom *
          </label>
          <Input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Dupont"
            className="font-body text-sm font-light border-border/50"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
          Email *
        </label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jean@exemple.fr"
          className="font-body text-sm font-light border-border/50"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-body tracking-luxury uppercase text-muted-foreground mb-2">
          Téléphone *
        </label>
        <Input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+33 6 12 34 56 78"
          className="font-body text-sm font-light border-border/50"
          required
        />
      </div>

      {/* Recap */}
      <div className="border-t border-border/50 pt-4 space-y-2">
        <div className="flex justify-between font-body text-sm text-muted-foreground">
          <span>{nights} nuit{nights > 1 ? "s" : ""}</span>
          <span>{total}€</span>
        </div>
        {supplements.length > 0 && (
          <p className="font-body text-xs text-muted-foreground">
            Inclus : {supplements.join(", ")}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gold-gradient text-primary-foreground text-xs tracking-luxury uppercase px-8 py-4 font-body font-normal hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {submitting ? (
          "Envoi en cours..."
        ) : (
          <span className="flex items-center justify-center gap-2">
            <Send size={14} /> Réserver maintenant
          </span>
        )}
      </button>
    </form>
  );
};

export default BookingForm;
