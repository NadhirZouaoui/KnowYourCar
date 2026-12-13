import { useRef, useState } from "react";
import type { Car } from "../data";

interface kmPopUpProps {
  isOpen: boolean;
  car: Car;
  handleChange: (carId: number, KmUpdateInput: number) => void;
  handlePayer: () => void;
  handleAnnuler: () => void;
}

export default function KmUpdatePopUp(props: kmPopUpProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const refuser = (message: string) => {
    if (inputRef.current) inputRef.current.value = "";
    setErrorMessage(message);
    inputRef.current?.parentElement?.animate(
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

  const handleValider = (KmUpdateInput: string) => {
    const KmUpdateInputNumber = Number(KmUpdateInput);
    if (KmUpdateInput == "") {
      refuser("tu dois remplir le champ du mise a jour du Kilometrage");
      return;
    }
    if (isNaN(KmUpdateInputNumber)) {
      refuser("vous devez entrer un nombre valide");
      return;
    }
    if (KmUpdateInputNumber < props.car.kilometrage) {
      refuser(
        "le nouveau Kilometrage ne peux pas etre inferieur a l'ancien kilometrage",
      );
      return;
    }

    props.handleChange(props.car.id, KmUpdateInputNumber);
    props.handlePayer();
    setErrorMessage("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const fermer = () => {
    if (inputRef.current) inputRef.current.value = "";
    setErrorMessage("");
    props.handleAnnuler();
  };

  return (
    <div
      className={`transition-all ease-in duration-100  ${!props.isOpen ? "opacity-0 invisible pointer-events-none" : "visible opacity-100"} fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-xl `}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vidange-km-title"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-900/10 text-neutral-900">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </div>
            <div>
              <h2
                id="vidange-km-title"
                className="text-lg font-bold tracking-tight text-neutral-900"
              >
                Mettre à jour le kilométrage
              </h2>
              <p className="text-xs font-medium text-neutral-500">
                {props.car.name} · Kilométrage ancien : {props.car.kilometrage}
                km
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Fermer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-neutral-200/70 text-neutral-700 shadow-sm transition hover:bg-neutral-300/80 active:translate-y-0.5"
            onClick={fermer}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Current Kilometrage Input Section */}
        <div className="space-y-2">
          <label
            htmlFor="vidange-current-km-input"
            className="block text-sm font-semibold text-neutral-800"
          >
            Kilométrage actuel (km)
          </label>

          <div className="relative flex items-center">
            <input
              ref={inputRef}
              id="vidange-current-km-input"
              type="number"
              inputMode="numeric"
              placeholder="50000"
              className={`w-full rounded-2xl border ${errorMessage ? "border-red-600 focus:border-red-600 focus:ring-red-600/20" : "border-neutral-300/90 focus:border-neutral-800 focus:ring-neutral-800/20"} bg-white/95 py-3 pr-14 pl-4 text-base font-semibold text-neutral-900 placeholder-neutral-400 shadow-inner transition outline-none focus:ring-2`}
            />
            <span className="pointer-events-none absolute right-4 text-sm font-semibold text-neutral-500">
              km
            </span>
          </div>
        </div>
        {errorMessage && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {errorMessage}
          </p>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={fermer}
            className="shrink-0 flex items-center cursor-pointer gap-1 px-4 py-2 rounded-full bg-black/75 text-white text-sm font-semibold active:scale-95 transition"
          >
            Annuler
          </button>
          <button
            onClick={() => {
              handleValider(inputRef.current?.value ?? "");
            }}
            className="shrink-0 flex items-center cursor-pointer gap-1 px-4 py-2 rounded-full bg-black/75 text-white text-sm font-semibold active:scale-95 transition"
          >
            Valider
          </button>
        </div>
      </div>
    </div>
  );
}
