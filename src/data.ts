export enum Etat {
  Depasse,
  Bientot,
  Ok,
  None,
}
interface reparation {
  typeReparation: string;
  detailReparation: string;
  dateReparation: Date;
}
interface paimentObligatoire {
  datePaiment: Date | null;
  dateDelai: Date | null;
}

interface vidange extends paimentObligatoire {
  kmPaiment: number;
  kmDelai: number;
}

interface Car {
  id: number;
  name: string;
  description: string;
  kilometrage: number;
  assurance: paimentObligatoire;
  vignette: paimentObligatoire;
  visiteTech: paimentObligatoire;
  vidange: vidange;
  historique: reparation[];
  imagePath: string;
}
const cars: Car[] = [
  {
    id: 0,
    name: "MG rx5",
    description: "MG li baba ma y7ebech ykhalini nsou9ha",
    kilometrage: 50000,
    assurance: { dateDelai: null, datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: null,
    imagePath: "./images/MG_image.webp",
  },
  {
    id: 1,
    name: "VW jetta",
    description: "jetta ljamila",
    kilometrage: 300000,
    assurance: { dateDelai: null, datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: null,
    imagePath: "../public/images/MG_image.webp",
  },
  {
    id: 2,
    name: "fiat punto",
    description: "lfiat li heya a7sen karhba 3ana fi dar",
    kilometrage: 100000,
    assurance: { dateDelai: null, datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: null,
    imagePath: "../public/images/MG_image.webp",
  },
];

export default cars;
