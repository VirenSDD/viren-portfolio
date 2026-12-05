import { describe, expect, it } from 'vitest';
import { yearsOfExperience } from '@domain/experience';
import { InvalidYearMonthError, yearMonth } from '@domain/year-month';

describe('yearsOfExperience', () => {
  const start = yearMonth('2022-06');

  it('cuenta solo años completos', () => {
    expect(yearsOfExperience(start, new Date(2026, 4, 31))).toBe(3); // mayo 2026
    expect(yearsOfExperience(start, new Date(2026, 5, 1))).toBe(4); // junio 2026
    expect(yearsOfExperience(start, new Date(2026, 11, 5))).toBe(4);
  });

  it('nunca devuelve negativo si la fecha de inicio es futura', () => {
    expect(yearsOfExperience(start, new Date(2021, 0, 1))).toBe(0);
  });
});

describe('yearMonth', () => {
  it('parsea AAAA-MM', () => {
    expect(yearMonth('2018-09')).toEqual({ year: 2018, month: 9 });
  });

  it.each(['2022', '2022-13', '2022-00', '22-06', 'junio 2022'])('rechaza "%s"', (value) => {
    expect(() => yearMonth(value)).toThrow(InvalidYearMonthError);
  });
});
