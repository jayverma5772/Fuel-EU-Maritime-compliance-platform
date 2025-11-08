import { PoolRepository } from "../../ports/PoolRepository";

export class GetAdjustedCbByYearUseCase {
  constructor(private poolRepo: PoolRepository) {}

  async execute(year: number): Promise<Map<string, number>> {
    return this.poolRepo.getAdjustedCbByYear(year);
  }
}