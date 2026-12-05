import type { Portfolio } from '@domain/portfolio';

/** Puerto: de dónde vienen los datos es cosa de infraestructura. */
export interface PortfolioRepository {
  get(): Portfolio;
}
