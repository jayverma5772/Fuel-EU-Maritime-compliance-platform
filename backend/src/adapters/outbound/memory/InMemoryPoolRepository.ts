import { Pool, PoolMember } from "../../../core/domain/Pool";
import { PoolRepository } from "../../../core/ports/PoolRepository";

export class InMemoryPoolRepository implements PoolRepository {
  private pools: Pool[] = [];
  private adjustedCbByYear: Map<number, Map<string, number>> = new Map();

  constructor() {
    // Initialize with sample CB data for different years
    const sampleData = [
      { year: 2024, ships: [
        { id: 'SHIP001', cb: 2.5 },
        { id: 'SHIP002', cb: -1.2 },
        { id: 'SHIP003', cb: 3.0 },
        { id: 'SHIP004', cb: -0.8 }
      ]},
      { year: 2025, ships: [
        { id: 'SHIP001', cb: 2.8 },
        { id: 'SHIP002', cb: -0.9 },
        { id: 'SHIP003', cb: 3.2 },
        { id: 'SHIP004', cb: -0.5 }
      ]}
    ];

    // Populate the adjustedCbByYear map
    sampleData.forEach(yearData => {
      const yearMap = new Map<string, number>();
      yearData.ships.forEach(ship => {
        yearMap.set(ship.id, ship.cb);
      });
      this.adjustedCbByYear.set(yearData.year, yearMap);
    });
  }

  async createPool(year: number, members: PoolMember[]): Promise<Pool> {
    const pool = new Pool(Date.now().toString(), year, members);
    
    if (!pool.validate()) {
      throw new Error("Invalid pool configuration");
    }
    
    this.pools.push(pool);
    return pool;
  }

  async getAdjustedCbByYear(year: number): Promise<Map<string, number>> {
    return this.adjustedCbByYear.get(year) || new Map<string, number>();
  }

  async getPoolsByYear(year: number): Promise<Pool[]> {
    return this.pools.filter(pool => pool.year === year);
  }
}