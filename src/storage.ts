import initialCars from "./data";
import { type Car } from "./data";
const KEY = "cars-v1";

export default function loadCars(): Car[] {
  try {
    const rawData = localStorage.getItem(KEY);
    if (rawData) {
      const data = JSON.parse(rawData);
      if (Array.isArray(data)) return data;
    }
  } catch {
    console.log("error getting from local storage");
  }
  return initialCars;
}

export function saveCars(cars: Car[]): void {
  try {
    const carsString: string = JSON.stringify(cars);
    localStorage.setItem(KEY, carsString);
  } catch {
    console.log("error saving in local storage");
  }
}
