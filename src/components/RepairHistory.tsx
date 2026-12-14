import { useState } from "react";
import { Trash2 } from "lucide-react";
import type { Car, reparation } from "../data";
import { getDateToDisplay } from "../date";

interface repairHistoryProps {
  car: Car;
  handleShowPopUp: () => void;
  handleRemove: (repair: reparation) => void;
}

export default function RepairHistory(props: repairHistoryProps) {
  // la réparation en attente de confirmation
  const [aSupprimer, setASupprimer] = useState<reparation | null>(null);

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">Réparations</h2>
        <button
          type="button"
          className="px-4 py-2 rounded-full bg-black/75 text-white text-sm font-semibold active:scale-95 transition cursor-pointer"
          onClick={props.handleShowPopUp}
        >
          + Ajouter
        </button>
      </div>
      {props.car.historique.length == 0 ? (
        <p className="mt-3 text-sm text-neutral-500">
          Aucune réparation enregistrée.
        </p>
      ) : (
        <ul className="mt-3 flex flex-col gap-3">
          {props.car.historique.map((repair, index) => {
            return (
              <li
                key={index}
                className="rounded-3xl bg-neutral-100 shadow-md px-4 py-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-bold leading-tight">
                    {repair.typeReparation}
                  </p>
                  <p className="shrink-0 text-sm text-neutral-500">
                    {getDateToDisplay(repair.dateReparation)}
                  </p>
                </div>
                <p className="mt-1 text-sm text-neutral-700 break-words">
                  {repair.detailReparation}
                </p>
                <p className="mt-1 text-xs text-neutral-500">{repair.km} km</p>

                <div className="mt-2 flex items-center justify-end gap-2 text-sm font-semibold">
                  {aSupprimer === repair ? (
                    <>
                      <span className="mr-auto text-red-600">Supprimer ?</span>
                      <button
                        type="button"
                        onClick={() => setASupprimer(null)}
                        className="px-3 py-1 rounded-full bg-neutral-200 cursor-pointer"
                      >
                        Non
                      </button>
                      <button
                        type="button"
                        onClick={() => props.handleRemove(repair)}
                        className="px-3 py-1 rounded-full bg-red-600 text-white cursor-pointer"
                      >
                        Oui
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      aria-label="Supprimer la réparation"
                      onClick={() => setASupprimer(repair)}
                      className="p-2 rounded-full text-neutral-500 active:bg-black/10 cursor-pointer"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
