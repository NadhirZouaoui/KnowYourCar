import { useRef, useState } from "react";
import type { reparation } from "../data";

interface RepairPopUpProps {
  isOpen: boolean;
  handleTogglePopUp: () => void;
  handleAddRepair: (repair: reparation) => void;
  handleKmChange: (km: number) => void;
}

export default function RepairAddPopUp(props: RepairPopUpProps) {
  const typeRef = useRef<HTMLInputElement>(null);
  const detailRef = useRef<HTMLTextAreaElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const kmRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const refuser = (message: string, field: HTMLElement | null) => {
    setErrorMessage(message);
    field?.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-8px)" },
        { transform: "translateX(8px)" },
        { transform: "translateX(-5px)" },
        { transform: "translateX(5px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 300, easing: "ease-in-out" },
    );
  };

  const fermer = () => {
    if (typeRef.current) typeRef.current.value = "";
    if (detailRef.current) detailRef.current.value = "";
    if (dateRef.current) dateRef.current.value = "";
    if (kmRef.current) kmRef.current.value = "";
    setErrorMessage("");
    props.handleTogglePopUp();
  };

  const handleValider = () => {
    const type = typeRef.current?.value.trim() ?? "";
    const detail = detailRef.current?.value.trim() ?? "";
    const date = dateRef.current?.value ?? "";
    const kmTexte = kmRef.current?.value ?? "";
    const km = Number(kmTexte);

    if (type === "") {
      refuser("Indique le type de réparation", typeRef.current);
      return;
    }
    if (date === "") {
      refuser("Choisis une date valide", dateRef.current);
      return;
    }
    if (kmTexte === "" || !Number.isInteger(km) || km < 0) {
      refuser("Saisis un kilométrage valide", kmRef.current);
      return;
    }

    props.handleAddRepair({
      typeReparation: type,
      detailReparation: detail,
      dateReparation: date,
      km,
    });
    props.handleKmChange(km);
    fermer();
  };

  return (
    <div
      className={`transition-all ease-in duration-100  ${!props.isOpen ? "opacity-0 invisible pointer-events-none" : "visible opacity-100"} fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-xl `}
      role="dialog"
      aria-modal="true"
      aria-labelledby="repair-title"
    >
      <div className="w-full max-w-md max-h-full overflow-y-auto rounded-3xl bg-white/90 p-6 shadow-2xl">
        <h2 id="repair-title" className="text-lg font-bold text-neutral-900">
          Ajouter une réparation
        </h2>

        <div className="mt-4 flex flex-col gap-3 text-sm font-semibold text-neutral-800">
          <label className="flex flex-col gap-1">
            Type
            <input
              type="text"
              placeholder="Freins"
              className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-neutral-800/20"
              ref={typeRef}
            />
          </label>
          <label className="flex flex-col gap-1">
            Détail
            <textarea
              rows={3}
              placeholder="Plaquettes avant changées"
              className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-neutral-800/20"
              ref={detailRef}
            />
          </label>
          <label className="flex flex-col gap-1">
            Date
            <input
              type="date"
              className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-neutral-800/20"
              ref={dateRef}
            />
          </label>
          <label className="flex flex-col gap-1">
            Kilométrage
            <input
              type="number"
              inputMode="numeric"
              placeholder="50000"
              className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-neutral-800/20"
              ref={kmRef}
            />
          </label>
        </div>

        {errorMessage && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-600">
            {errorMessage}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            className="px-4 py-2 rounded-full bg-neutral-200 text-neutral-800 text-sm font-semibold active:scale-95 transition cursor-pointer"
            onClick={fermer}
          >
            Annuler
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-full bg-black/75 text-white text-sm font-semibold active:scale-95 transition cursor-pointer"
            onClick={handleValider}
          >
            Valider
          </button>
        </div>
      </div>
    </div>
  );
}
