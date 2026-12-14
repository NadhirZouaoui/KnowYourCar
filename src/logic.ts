import { type Car, type echeance, type reparation } from "./data";
import { addYear, getDaysLeft, dateToIsoDate } from "./date";
import { Etat } from "./data";
const SOON_THRESHOLD_DAYS = 7;
const KILOMETRAGE_DE_VIDANGE = 10000;

export function setKilometrage(
  cars: Car[],
  carId: number,
  kilometrageInput: number,
): Car[] {
  return cars.map((car) => {
    if (
      car.id !== carId ||
      car.kilometrage > kilometrageInput ||
      isNaN(kilometrageInput)
    )
      return car;
    else return { ...car, kilometrage: kilometrageInput };
  });
}

export function addRepair(
  initialCars: Car[],
  carId: number,
  repair: reparation,
): Car[] {
  return initialCars.map((car) => {
    if (car.id !== carId) return car;
    else {
      return {
        ...car,
        historique: [...car.historique, repair],
      };
    }
  });
}

export function removeRepair(
  cars: Car[],
  carId: number,
  repair: reparation,
): Car[] {
  return cars.map((car) => {
    if (car.id !== carId) return car;
    return { ...car, historique: car.historique.filter((r) => r !== repair) };
  });
}

export function payer(
  initialCars: Car[],
  carId: number,
  typePaiment: echeance,
): Car[] {
  const today: string = dateToIsoDate(new Date());
  const nextYear = addYear(today);

  return initialCars.map((car) => {
    if (car.id !== carId) {
      return car;
    }

    return {
      ...car,
      [typePaiment]: {
        ...car[typePaiment],
        datePaiment: today,
        dateDelai: nextYear,
      },
    };
  });
}

export function payerVidange(initialCars: Car[], carId: number) {
  const payedCars = payer(initialCars, carId, "vidange");
  return payedCars.map((car) => {
    if (car.id !== carId) return car;
    return {
      ...car,
      vidange: {
        ...car.vidange,
        kmPaiment: car.kilometrage,
        kmDelai: car.kilometrage + KILOMETRAGE_DE_VIDANGE,
      },
    };
  });
}

export function getEtat(dateDelai: string | null) {
  if (dateDelai == null) return Etat.None;
  const daysLeft = getDaysLeft(dateDelai);
  if (daysLeft == null) return Etat.None;
  if (daysLeft >= SOON_THRESHOLD_DAYS) return Etat.Ok;
  if (daysLeft >= 0) return Etat.Bientot;
  return Etat.Depasse;
}
export function getEtatVidange(
  currentKM: number,
  KMChange: number | null,
  dateDelai: string | null,
): Etat {
  if (currentKM == null || KMChange == null) return Etat.None;
  const etatDate = getEtat(dateDelai);
  let etatKM: Etat = Etat.None;
  const differenceKilometrage = KMChange - currentKM;

  if (differenceKilometrage < 0) etatKM = Etat.Depasse;
  else if (differenceKilometrage < 500) etatKM = Etat.Bientot;
  else etatKM = Etat.Ok;

  return Math.min(etatKM, etatDate);
}

export function getEtatGeneral(car: Car): Etat {
  return Math.min(
    getEtat(car.assurance.dateDelai),
    getEtat(car.vignette.dateDelai),
    getEtat(car.visiteTech.dateDelai),
    getEtatVidange(car.kilometrage, car.vidange.kmDelai, car.vidange.dateDelai),
  );
}
