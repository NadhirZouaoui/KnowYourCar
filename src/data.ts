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
    assurance: { dateDelai: "2027-10-30", datePaiment: "2026-10-31" },
    vignette: { dateDelai: "2027-01-01", datePaiment: "2026-01-01" },
    visiteTech: { dateDelai: "2027-01-01", datePaiment: null },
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
    kilometrage: 308000,
    assurance: { dateDelai: "2027-01-03", datePaiment: "2026-01-03" },
    vignette: { dateDelai: "2027-01-01", datePaiment: "2026-01-01" },
    visiteTech: { dateDelai: "2027-08-07", datePaiment: "2025-06-26" },
    vidange: {
      dateDelai: "2027-12-01",
      datePaiment: "2026-12-01",
      kmDelai: 317000,
      kmPaiment: 307000,
    },
    historique: [
      {
        typeReparation: "Courroie de distribution",
        detailReparation: "Changement de la courroie de distribution",
        dateReparation: "2026-12-01",
        km: 307000,
      },
    ],
    imagePath: "/images/jetta_image.webp",
  },
  {
    id: 2,
    name: "fiat punto",
    description: "",
    kilometrage: 211000,
    assurance: { dateDelai: "2027-01-29", datePaiment: "2026-07-30" },
    vignette: { dateDelai: "2027-01-01", datePaiment: "2026-01-01" },
    visiteTech: { dateDelai: "2027-08-04", datePaiment: "2025-07-25" },
    vidange: {
      dateDelai: null,
      datePaiment: null,
      kmDelai: 220000,
      kmPaiment: 210000,
    },
    historique: [
      {
        typeReparation: "Courroie de distribution",
        detailReparation: "Changement de la courroie de distribution",
        dateReparation: "2026-12-07",
        km: 210000,
      },
    ],
    imagePath: "/images/fiat_image.png",
  },
];

export default initialCars;
