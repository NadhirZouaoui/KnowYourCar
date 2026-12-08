export function getDateToDisplay(date: string | null) {
  if (date == null) return "";

  const dateTypeDate = new Date(date);
  const day = String(dateTypeDate.getDate()).padStart(2, "0");
  const month = String(dateTypeDate.getMonth() + 1).padStart(2, "0");
  const year = dateTypeDate.getFullYear();

  const dateToDisplay = `${day}/${month}/${year}`;

  return dateToDisplay;
}

export function dateToIsoDate(date: Date): string {
  if (date == null) return "";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const isoDate = `${year}-${month}-${day}`;

  return isoDate;
}

export function addYear(date: string | null) {
  if (date == null) return null;
  const newDate = new Date(date);
  newDate.setFullYear(newDate.getFullYear() + 1);
  return dateToIsoDate(newDate);
}

export function getDaysLeft(date: string | null) {
  if (date == null) return null;

  const msPerDay = 1000 * 3600 * 24;
  const today: Date = new Date();
  const [year, month, day] = date.split("-").map(Number);
  const dateTypeDate = new Date(year, month - 1, day);

  today.setHours(0, 0, 0, 0);
  dateTypeDate.setHours(0, 0, 0, 0);

  return Math.round((dateTypeDate.getTime() - today.getTime()) / msPerDay);
}
