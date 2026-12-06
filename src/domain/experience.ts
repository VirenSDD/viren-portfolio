import { monthsBetween, yearMonthOf, type YearMonth } from './year-month';

export const yearsOfExperience = (careerStart: YearMonth, today: Date): number => {
  const months = monthsBetween(careerStart, yearMonthOf(today));
  return Math.max(0, Math.floor(months / 12));
};
