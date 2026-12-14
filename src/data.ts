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

export interface reparation {
  typeReparation: string;
  detailReparation: string;
  dateReparation: string;
  km: number;
}
interface paimentObligatoire {
  datePaiment: string | null;
  dateDelai: string | null;
}

interface vidange extends paimentObligatoire {
  kmPaiment: number | null;
  kmDelai: number | null;
}
export type echeance = "assurance" | "vignette" | "visiteTech" | "vidange";

export interface Car {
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
const initialCars: Car[] = [
  {
    id: 0,
    name: "MG rx5",
    description: "",
    kilometrage: 50000,
    assurance: { dateDelai: "2027-02-11", datePaiment: null },
    vignette: { dateDelai: "2026-12-11", datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: [],
    imagePath: "/images/mg_image.png",
  },
  {
    id: 1,
    name: "VW jetta",
    description: "",
    kilometrage: 300000,
    assurance: { dateDelai: "2026-12-06", datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: null,
      kmPaiment: null,
    },
    historique: [],
    imagePath: "/images/jetta_image.webp",
  },
  {
    id: 2,
    name: "fiat punto",
    description: "",
    kilometrage: 100000,
    assurance: { dateDelai: "2026-12-31", datePaiment: null },
    vignette: { dateDelai: null, datePaiment: null },
    visiteTech: { dateDelai: null, datePaiment: null },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: 99999,
      kmPaiment: 0,
    },
    historique: [],
    imagePath: "/images/fiat_image.png",
  },
];

export default initialCars;
