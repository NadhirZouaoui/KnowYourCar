import { type Car, type echeance, CLASS_CSS_ETAT, Etat } from "../data";
import { getDateToDisplay } from "../date";
import { getEtat, getEtatVidange } from "../logic";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  MinusCircle,
  ChevronRight,
  ShieldCheck,
  FileText,
  ClipboardCheck,
  Droplets,
  type LucideIcon,
} from "lucide-react";

const LABELS: Record<echeance, string> = {
  assurance: "Assurance",
  vignette: "Vignette",
  visiteTech: "Visite technique",
  vidange: "Vidange",
};

// icône propre à chaque échéance (grosse icône à gauche)
const TYPE_ICONS: Record<echeance, LucideIcon> = {
  assurance: ShieldCheck,
  vignette: FileText,
  visiteTech: ClipboardCheck,
  vidange: Droplets,
};

// petite icône du badge d'état
const ETAT_ICONS: Record<Etat, LucideIcon> = {
  [Etat.Ok]: CheckCircle2,
  [Etat.Bientot]: Clock,
  [Etat.Depasse]: AlertTriangle,
  [Etat.None]: MinusCircle,
};

type EcheanceCardProps = {
  car: Car;
  echeance: echeance;
  onPay: (carId: number, typePaiment: echeance) => void;
};

export function EcheanceCard({ car, echeance, onPay }: EcheanceCardProps) {
  const { dateDelai, datePaiment } = car[echeance];

  // la vidange tient aussi compte du kilométrage
  const etat =
    echeance === "vidange"
      ? getEtatVidange(
          car.kilometrage,
          car.vidange.kmDelai,
          car.vidange.dateDelai,
        )
      : getEtat(dateDelai);

  const TypeIcon = TYPE_ICONS[echeance];
  const EtatIcon = ETAT_ICONS[etat];

  return (
    <div
      className={`w-full px-4 py-2 rounded-3xl shadow-md flex items-center gap-4 ${CLASS_CSS_ETAT[etat].cssClass}`}
    >
      {/* icône du type d'échéance */}
      <div className="shrink-0 w-14 h-14 rounded-2xl bg-white/50 flex items-center justify-center">
        <TypeIcon size={28} />
      </div>

      {/* infos */}
      <div className="flex-1 min-w-0">
        <p className="text-lg font-bold leading-tight">{LABELS[echeance]}</p>

        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-white/60 text-xs font-semibold">
          <EtatIcon size={14} />
          {CLASS_CSS_ETAT[etat].label}
        </span>

        <p className="mt-1 text-sm opacity-80">
          {dateDelai == null
            ? "Aucune échéance"
            : `Échéance : ${getDateToDisplay(dateDelai)}`}
        </p>

        {echeance === "vidange" && car.vidange.kmDelai != null && (
          <p className="text-sm opacity-80">
            Prochaine à {car.vidange.kmDelai.toLocaleString("fr-FR")} km
          </p>
        )}

        {datePaiment != null && (
          <p className="text-xs opacity-60">
            Payé le {getDateToDisplay(datePaiment)}
          </p>
        )}
      </div>

      {/* bouton payer */}
      <button
        onClick={() => onPay(car.id, echeance)}
        className="shrink-0 flex items-center cursor-pointer gap-1 pl-4 pr-2 py-2 rounded-full bg-black/75 text-white text-sm font-semibold active:scale-95 transition"
      >
        Payer
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
