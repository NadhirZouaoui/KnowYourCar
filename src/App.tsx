import { useEffect, useState } from "react";
import "./App.css";
import Home from "./pages/home";
import { route } from "./route";

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const hundleHashChange = () => {
      setHash(window.location.hash);
    };

    window.addEventListener("hashchange", hundleHashChange);

    return () => window.removeEventListener("hashchange", hundleHashChange);
  }, []);

  const currentRoute = route(hash);

  return <>{currentRoute.page === "home" ? <Home /> : <></>}</>;
}
export default App;
