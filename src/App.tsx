import { useEffect, useState } from "react";
import "./App.css";
import Home from "./pages/home";
import { route } from "./route";
import { type Car, type echeance, type reparation } from "./data";
import {
  addRepair,
  payer,
  payerVidange,
  removeRepair,
  setKilometrage,
} from "./logic";
import { CarPage } from "./pages/carPage";
import loadCars, { saveCars } from "./storage";

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [carsState, setCars] = useState<Car[]>(loadCars);
  const [previousCars, setPreviousCars] = useState<Car[] | null>(null);

  useEffect(() => {
    const hundleHashChange = () => {
      setHash(window.location.hash);
    };
    window.addEventListener("hashchange", hundleHashChange);
    return () => window.removeEventListener("hashchange", hundleHashChange);
  }, []);

  useEffect(() => {
    saveCars(carsState);
  }, [carsState]);

  const handlePaiment = (carId: number, typePaiment: echeance) => {
    setPreviousCars(carsState);
    setCars((prev) =>
      typePaiment == "vidange"
        ? payerVidange(prev, carId)
        : payer(prev, carId, typePaiment),
    );
  };

  const handleUndoPaiment = () => {
    if (previousCars) setCars(previousCars);
    setPreviousCars(null);
  };

  const handleKmChange = (carId: number, kilometrageInput: number) => {
    setCars((prev) => setKilometrage(prev, carId, kilometrageInput));
  };

  const handleAddRepair = (carId: number, repair: reparation) => {
    setCars((prev) => addRepair(prev, carId, repair));
    setPreviousCars(null);
  };

  const handleRemoveRepair = (carId: number, repair: reparation) => {
    setCars((prev) => removeRepair(prev, carId, repair));
    setPreviousCars(null);
  };

  const currentRoute = route(hash);

  return (
    <>
      {currentRoute.page === "home" ? (
        <Home cars={carsState} />
      ) : (
        <CarPage
          onKmChange={handleKmChange}
          onPay={handlePaiment}
          onAddRepair={handleAddRepair}
          onRemoveRepair={handleRemoveRepair}
          car={carsState[Number(currentRoute.id)]}
        />
      )}
      {previousCars !== null && (
        <button
          onClick={handleUndoPaiment}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-10 px-5 py-3 rounded-full bg-black/80 text-white text-sm font-semibold shadow-lg active:scale-95 transition cursor-pointer"
        >
          Annuler le dernier paiement
        </button>
      )}
    </>
  );
}
export default App;
