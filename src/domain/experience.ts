import { monthsBetween, yearMonthOf, type YearMonth } from './year-month';

/**
 * Años completos de experiencia profesional desde `careerStart` hasta `today`.
 * Se redondea hacia abajo: con 4 años y 11 meses se dice «4 años», nunca se infla.
 */
export const yearsOfExperience = (careerStart: YearMonth, today: Date): number => {
  const months = monthsBetween(careerStart, yearMonthOf(today));
  return Math.max(0, Math.floor(months / 12));
};
