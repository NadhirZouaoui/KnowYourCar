import { useEffect, useState } from "react";
import "./App.css";
import Home from "./pages/home";
import { route } from "./route";
import { type Car, type echeance } from "./data";
import { payer, payerVidange } from "./logic";
import { CarPage } from "./pages/carPage";
import loadCars, { saveCars } from "./storage";

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [carsState, setCars] = useState<Car[]>(loadCars);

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
    setCars((prev) => {
      if (typePaiment == "vidange") return payerVidange(prev, carId);
      return payer(prev, carId, typePaiment);
    });
  };

  const currentRoute = route(hash);

  let carId: number | null = null;
  if (currentRoute.page == "car") carId = Number(currentRoute.id);

  return (
    <>
      {currentRoute.page === "home" ? (
        <Home cars={carsState} />
      ) : (
        <CarPage onPay={handlePaiment} car={carsState[carId]} />
      )}
    </>
  );
}
export default App;
