import { Phone } from "lucide-react";
import { PHONE_DISPLAY, TEL } from "@/config/business";

const Cta = ({ href = "#contact", label = "Get my free quote", className = "" }: { href?: string; label?: string; className?: string }) => (
  <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
    <a href={href} className="btn btn-hot">
      {label}
    </a>
    <a href={TEL} className="btn btn-line">
      <Phone className="w-5 h-5" aria-hidden /> {PHONE_DISPLAY}
    </a>
  </div>
);

export default Cta;
