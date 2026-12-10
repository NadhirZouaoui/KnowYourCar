import initialCars from "./data";

export type Route = { page: "home" } | { page: "car"; id: number };

export function route(hash: string): Route {
  const [, page, text] = hash.split("/");
  if (page === "car" && text) {
    let idCar = Number(text);
    if (Number.isInteger(idCar) && idCar >= 0 && idCar < initialCars.length)
      return { page: "car", id: idCar };
  }
  return { page: "home" };
}
