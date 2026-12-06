import type { PortfolioRepository } from '@application/portfolio-repository';
import type { Portfolio } from '@domain/portfolio';
import { portfolioData } from './portfolio.data';

export class StaticPortfolioRepository implements PortfolioRepository {
  constructor(private readonly data: Portfolio = portfolioData) {}

  get(): Portfolio {
    return this.data;
  }
}
