import { useRef } from "react";
import type { Car } from "../data";

interface kmPopUpProps {
  isOpen: boolean;
  car: Car;
  handleChange: (carId: number, KmUpdateInput: number) => void;
  handleValider: () => void;
  handleAnnuler: () => void;
}

export default function KmUpdatePopUp(props: kmPopUpProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div
      className={`transition-all ease-in duration-100  ${!props.isOpen ? "opacity-0 pointer-events-none" : "opacity-100"} fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-xl `}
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
                MG rx5 · Kilométrage ancien : 50 000 km
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Fermer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-neutral-200/70 text-neutral-700 shadow-sm transition hover:bg-neutral-300/80 active:translate-y-0.5"
            onClick={props.handleAnnuler}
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
              className="w-full rounded-2xl border border-neutral-300/90 bg-white/95 py-3 pr-14 pl-4 text-base font-semibold text-neutral-900 placeholder-neutral-400 shadow-inner transition outline-none focus:border-neutral-800 focus:ring-2 focus:ring-neutral-800/20"
            />
            <span className="pointer-events-none absolute right-4 text-sm font-semibold text-neutral-500">
              km
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={props.handleAnnuler}
            className="shrink-0 flex items-center cursor-pointer gap-1 px-4 py-2 rounded-full bg-black/75 text-white text-sm font-semibold active:scale-95 transition"
          >
            Annuler
          </button>
          <button
            onClick={() => {
              props.handleChange(props.car.id, Number(inputRef.current.value));
              props.handleValider();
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
