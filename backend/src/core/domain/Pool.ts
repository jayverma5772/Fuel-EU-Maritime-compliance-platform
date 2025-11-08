export interface PoolMember {
    shipId: string;
    cbBefore: number;
    cbAfter: number;
}

export class Pool {
    readonly id: string;
    readonly year: number;
    readonly members: PoolMember[];

    constructor(id: string, year: number, members: PoolMember[]) {
        this.id = id;
        this.year = year;
        this.members = members;
    }

    validate(): boolean {
        const totalCbAfter = this.members.reduce((sum, m) => sum + m.cbAfter, 0);
        if (totalCbAfter < 0) return false;

        const deficitShips = this.members.filter(m => m.cbBefore < 0);
        if (deficitShips.some(ship => ship.cbAfter < ship.cbBefore)) return false;

        const surplusShips = this.members.filter(m => m.cbBefore > 0);
        if (surplusShips.some(ship => ship.cbAfter < 0)) return false;

        return true;
    }

    getTotalCb(): number {
        return this.members.reduce((sum, m) => sum + m.cbAfter, 0);
    }
}
