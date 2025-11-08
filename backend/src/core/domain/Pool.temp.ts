export interface PoolMember {
  shipId: string;
  cbBefore: number;
  cbAfter: number;
}

export class Pool {
  constructor(
    public readonly id: string,
    public readonly year: number,
    public readonly members: PoolMember[]
  ) {}

  public validate(): boolean {
    // Rule 1: Sum(adjustedCB) ≥ 0
    const totalCbAfter = this.members.reduce((sum, m) => sum + m.cbAfter, 0);
    if (totalCbAfter < 0) return false;

    // Rule 2: Deficit ships cannot exit worse
    const deficitShips = this.members.filter(m => m.cbBefore < 0);
    if (deficitShips.some(ship => ship.cbAfter < ship.cbBefore)) return false;

    // Rule 3: Surplus ships cannot exit negative
    const surplusShips = this.members.filter(m => m.cbBefore > 0);
    if (surplusShips.some(ship => ship.cbAfter < 0)) return false;

    return true;
  }

  public getTotalCb(): number {
    return this.members.reduce((sum, m) => sum + m.cbAfter, 0);
  }
}