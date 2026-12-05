/** Valor inmutable "año-mes" (p. ej. 2022-06). Las fechas de un CV no necesitan día. */
export interface YearMonth {
  readonly year: number;
  readonly month: number; // 1–12
}

export class InvalidYearMonthError extends Error {
  constructor(value: string) {
    super(`Fecha no válida: "${value}". Formato esperado: AAAA-MM`);
    this.name = 'InvalidYearMonthError';
  }
}

export const yearMonth = (value: string): YearMonth => {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) throw new InvalidYearMonthError(value);
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) throw new InvalidYearMonthError(value);
  return Object.freeze({ year, month });
};

export const yearMonthOf = (date: Date): YearMonth =>
  Object.freeze({ year: date.getFullYear(), month: date.getMonth() + 1 });

/** Meses completos transcurridos entre dos año-mes (negativo si `to` es anterior). */
export const monthsBetween = (from: YearMonth, to: YearMonth): number =>
  (to.year - from.year) * 12 + (to.month - from.month);
