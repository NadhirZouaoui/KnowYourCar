import cars from "./data";
import { addYear, getDaysLeft } from "./date";
import { Etat } from "./data";
const SOON_THRESHOLD_DAYS = 7;
const KILOMETRAGE_DE_VIDANGE = 10000;
type echeance = "assurance" | "vignette" | "visiteTech" | "vidange";

export function payer(carId: number, typePaiment: echeance) {
  const currentCarPaiment = cars[carId][typePaiment];
  const today: Date = new Date();
  currentCarPaiment.datePaiment = today;
  currentCarPaiment.dateDelai = addYear(today);
}

export function payerVidange(carId: number) {
  payer(carId, "vidange");
  const currentCar = cars[carId];
  currentCar.vidange.kmPaiment = currentCar.kilometrage;
  currentCar.vidange.kmDelai = currentCar.kilometrage + KILOMETRAGE_DE_VIDANGE;
}

export function getEtat(dateDelai: Date | null) {
  if (dateDelai == null) return Etat.None;
  const daysLeft = getDaysLeft(dateDelai);
  if (daysLeft >= SOON_THRESHOLD_DAYS) return Etat.Ok;
  if (daysLeft >= 0) return Etat.Bientot;
  return Etat.Depasse;
}
export function getEtatVidange(
  currentKM: number,
  KMChange: number,
  dateDelai: Date,
) {
  if (currentKM == null || KMChange == null) return Etat.None;
  const etatDate = getEtat(dateDelai);
  let etatKM: Etat = Etat.None;
  const differenceKilometrage = KMChange - currentKM;

  if (differenceKilometrage < 0) etatKM = Etat.Depasse;
  else if (differenceKilometrage < 500) etatKM = Etat.Bientot;
  else etatKM = Etat.Ok;

  return Math.min(etatKM, etatDate);
}

export function getEtatGeneral(carId: number): Etat {
  const car = cars[carId];
  return Math.min(
    getEtat(car.assurance.dateDelai),
    getEtat(car.vignette.dateDelai),
    getEtat(car.visiteTech.dateDelai),
  );
}
