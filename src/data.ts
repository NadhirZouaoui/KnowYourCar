import MG_image from "./assets/MG_image.webp";
import jetta_image from "./assets/jetta_image.jpeg";
import fiat_image from "./assets/fiat_image.jpg";

enum Etat {
  Ok,
  Bientot,
  Depasse,
}
interface reparation {
  typeReparation: string;
  detailReparation: string;
  dateReparation: Date;
}
interface paimentObligatoire {
  datePaiment: Date;
  dateDelai: Date;
  etat: Etat;
}

interface Car {
  name: string;
  description: string;
  kilometrage: number;
  assurance: paimentObligatoire;
  vignette: paimentObligatoire;
  visiteTech: paimentObligatoire;
  vidange: paimentObligatoire;
  historique: reparation[];
  imagePath: string;
  etatGeneral: Etat;
}
const cars: Car[] = [
  {
    name: "MG rx5",
    description: "MG li baba ma y7ebech ykhalini nsou9ha",
    kilometrage: 50000,
    assurance: null,
    vignette: null,
    visiteTech: null,
    vidange: null,
    historique: null,
    imagePath: MG_image,
    etatGeneral: Etat.Ok,
  },
  {
    name: "VW jetta",
    description: "jetta ljamila",

    kilometrage: 300000,
    assurance: null,
    vignette: null,
    visiteTech: null,
    vidange: null,
    historique: null,
    imagePath: jetta_image,
    etatGeneral: Etat.Ok,
  },
  {
    name: "fiat punto",
    description: "lfiat li heya a7sen karhba 3ana fi dar",
    kilometrage: 100000,
    assurance: null,
    vignette: null,
    visiteTech: null,
    vidange: null,
    historique: null,
    imagePath: fiat_image,
    etatGeneral: Etat.Ok,
  },
];

export default cars;
