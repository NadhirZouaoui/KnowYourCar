import {
  type Car,
  type echeance,
  type reparation,
  CLASS_CSS_ETAT,
} from "../data";
import { getEtatGeneral } from "../logic";
import { ChevronLeft } from "lucide-react";
import { EcheanceCard } from "../components/EcheanceCard";
import { useState } from "react";
import KmUpdatePopUp from "../components/KmUpdatePopUp";
import RepairHistory from "../components/RepairHistory";
import RepairAddPopUp from "../components/RepairPopUp";

interface carPageProps {
  car: Car;
  onPay: (carId: number, typePaiment: echeance) => void;
  onRemoveRepair: (carId: number, repair: reparation) => void;
  onKmChange: (carId: number, kilometrageInput: number) => void;
  onAddRepair: (carId: number, repair: reparation) => void;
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

  const [kmPopUp, setKmPopUp] = useState(false);
  const [repairPopUp, setRepairPopUp] = useState(false);

  const toggleKmPopUp = () => setKmPopUp(!kmPopUp);
  const toggleRepairPopUp = () => setRepairPopUp(!repairPopUp);

  return (
    <>
      <KmUpdatePopUp
        isOpen={kmPopUp}
        car={car}
        handleChange={props.onKmChange}
        handleAnnuler={toggleKmPopUp}
        handlePayer={() => {
          props.onPay(car.id, "vidange");
          toggleKmPopUp();
        }}
      />
      <div
        className={`min-h-screen w-full flex justify-center ${kmPopUp ? "pointer-events-none" : ""} `}
      >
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
            {echeances.map((e) => {
              if (e == "vidange")
                return (
                  <EcheanceCard
                    key={e}
                    car={car}
                    echeance={e}
                    onPay={toggleKmPopUp}
                  />
                );
              return (
                <EcheanceCard
                  key={e}
                  car={car}
                  echeance={e}
                  onPay={props.onPay}
                />
              );
            })}
          </div>

          {/* réparations */}
          <RepairHistory
            car={car}
            handleShowPopUp={toggleRepairPopUp}
            handleRemove={(repair) => props.onRemoveRepair(car.id, repair)}
          />
          <RepairAddPopUp
            isOpen={repairPopUp}
            handleTogglePopUp={toggleRepairPopUp}
            handleAddRepair={(repair: reparation) => {
              props.onAddRepair(car.id, repair);
            }}
            handleKmChange={(kmInput: number) =>
              props.onKmChange(car.id, kmInput)
            }
          />
        </div>
      </div>
    </>
  );
}
