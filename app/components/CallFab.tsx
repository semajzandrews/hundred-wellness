import { Phone } from "lucide-react";
import { BIZ } from "./data";

export default function CallFab() {
  return (
    <a href={BIZ.phoneHref} aria-label={`Call Hundred at ${BIZ.phone}`} className="call-fab px-5 py-3">
      <Phone size={18} />
      <span className="label text-[0.9rem]">Call the shop</span>
    </a>
  );
}
