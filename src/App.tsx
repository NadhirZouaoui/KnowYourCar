import { useEffect, useState } from "react";
import "./App.css";
import Home from "./pages/home";
import { route } from "./route";
import cars from "./data";
import { type Car, type echeance } from "./data";
import { payer, payerVidange } from "./logic";
import { CarPage } from "./pages/carPage";

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const hundleHashChange = () => {
      setHash(window.location.hash);
    };
    window.addEventListener("hashchange", hundleHashChange);
    return () => window.removeEventListener("hashchange", hundleHashChange);
  }, []);

  const [carsState, setCars] = useState<Car[]>(cars);
  const handlePaiment = (carId: number, typePaiment: echeance) => {
    setCars((prev) => {
      if (typePaiment == "vidange") return payerVidange(prev, carId);
      return payer(prev, carId, typePaiment);
    });
  };

  const currentRoute = route(hash);
  return (
    <>
      {currentRoute.page === "home" ? (
        <Home cars={carsState} />
      ) : (
        <CarPage payingFunction={() => handlePaiment(2, "vidange")} />
      )}
    </>
  );
}
export default App;
