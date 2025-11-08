import { Pool, PoolMember } from "../domain/Pool";

export interface PoolRepository {
  createPool(year: number, members: PoolMember[]): Promise<Pool>;
  getAdjustedCbByYear(year: number): Promise<Map<string, number>>;
  getPoolsByYear(year: number): Promise<Pool[]>;
}