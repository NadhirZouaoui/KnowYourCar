import { type Car, type echeance, CLASS_CSS_ETAT } from "../data";
import { getEtatGeneral } from "../logic";
import { ChevronLeft } from "lucide-react";
import { EcheanceCard } from "../components/EcheanceCard";

interface carPageProps {
  car: Car;
  onPay: (carId: number, typePaiment: echeance) => void;
}

const echeances: echeance[] = [
  "assurance",
  "vignette",
  "visiteTech",
  "vidange",
];

export function CarPage(props: carPageProps) {
  const { car } = props;
  const etatGeneral = getEtatGeneral(car);

  return (
    <div className="min-h-screen w-full flex justify-center">
      <div className="w-full max-w-125 px-3 pb-8">
        {/* header : retour + titre */}
        <header className="relative flex items-center justify-center py-4">
          <a
            href="#/"
            aria-label="Retour"
            className="absolute left-0 p-2 -ml-2 rounded-full active:bg-black/10"
          >
            <ChevronLeft size={28} />
          </a>
          <h1 className="text-xl font-bold">{car.name}</h1>
        </header>

        {/* carte voiture */}
        <div
          className={`flex items-center gap-4 rounded-3xl ${CLASS_CSS_ETAT[etatGeneral].cssClass} shadow-md p-4`}
        >
          <img
            src={car.imagePath}
            alt={car.name}
            className="w-1/2 max-h-32 object-contain"
          />
          <div>
            <p className="text-xl font-bold leading-tight">{car.name}</p>
            <p className="text-sm opacity-70">
              {car.kilometrage.toLocaleString("fr-FR")} km
            </p>
          </div>
        </div>

        {/* échéances */}
        <div className="flex flex-col gap-4 mt-5">
          {echeances.map((e) => (
            <EcheanceCard key={e} car={car} echeance={e} onPay={props.onPay} />
          ))}
        </div>
      </div>
    </div>
  );
}
