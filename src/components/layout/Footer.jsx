
import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-stone-50 flex flex-col items-center justify-center space-y-4">
      <a
        href="https://instagram.com/littlethoughts.life"
        target="_blank"
        rel="noopener noreferrer"
        className="text-stone-400 hover:text-stone-600 transition-colors"
      >
        <Instagram size={24} />
      </a>
      <p className="text-xs text-stone-400 font-light tracking-widest">
        &copy; {new Date().getFullYear()} LITTLETHOUGHTS.LIFE
      </p>
    </footer>
  );
};

export default Footer;
