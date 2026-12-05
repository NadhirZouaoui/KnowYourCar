export enum Etat {
  Depasse,
  Bientot,
  Ok,
  None,
}

export const CLASS_CSS_ETAT: Record<Etat, { cssClass: string; label: string }> =
  {
    [Etat.Depasse]: { cssClass: "depasseColor", label: "Délai dépassé" },
    [Etat.Bientot]: { cssClass: "bientotColor", label: "Délai proche" },
    [Etat.Ok]: { cssClass: "okColor", label: "Délai respecté" },
    [Etat.None]: { cssClass: "noneColor", label: "Délai non spécifié" },
  };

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
    description: "",
    kilometrage: 50000,
    assurance: { dateDelai: new Date(2026, 11, 31), datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: null,
    imagePath: "/images/mg_image.png",
  },
  {
    id: 1,
    name: "VW jetta",
    description: "",
    kilometrage: 300000,
    assurance: { dateDelai: new Date(2026, 11, 1), datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: null,
    imagePath: "/images/jetta_image.webp",
  },
  {
    id: 2,
    name: "fiat punto",
    description: "",
    kilometrage: 100000,
    assurance: { dateDelai: new Date(2026, 11, 31), datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: null,
    imagePath: "/images/fiat_image.png",
  },
];

export default cars;
