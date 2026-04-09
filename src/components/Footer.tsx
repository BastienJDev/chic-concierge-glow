import { Link } from "react-router-dom";
import logo from "@/assets/logo-pgh-transparent.png";

const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border/30">
      <div className="container mx-auto px-6 flex flex-col items-center gap-6">
        <img src={logo} alt="Premium Guest House" className="h-16 opacity-60" />
        <div className="flex gap-6">
          <Link to="/cgv" className="text-xs font-body font-light tracking-luxury uppercase text-muted-foreground hover:text-primary transition-colors">
            CGV
          </Link>
          <Link to="/cgu" className="text-xs font-body font-light tracking-luxury uppercase text-muted-foreground hover:text-primary transition-colors">
            CGU
          </Link>
        </div>
        <p className="font-body text-xs font-light tracking-luxury uppercase text-muted-foreground">
          © {new Date().getFullYear()} Premium Guest House — Conciergerie
        </p>
      </div>
    </footer>
  );
};

export default Footer;
