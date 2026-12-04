export function getDateToDisplay(date: Date | null) {
  if (date == null) return "";
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  const dateToDisplay = `${day}/${month}/${year}`;

  return dateToDisplay;
}

export function addYear(date: Date | null) {
  if (date == null) return null;
  const newDate = new Date(date);
  newDate.setFullYear(date.getFullYear() + 1);
  return newDate;
}

export function getDaysLeft(date: Date | null) {
  if (date == null) return null;
  const msPerDay = 1000 * 3600 * 24;
  const today: Date = new Date();

  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  return Math.round((date.getTime() - today.getTime()) / msPerDay);
}
