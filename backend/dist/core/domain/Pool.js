"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pool = void 0;
class Pool {
    constructor(id, year, members) {
        this.id = id;
        this.year = year;
        this.members = members;
    }
    validate() {
        const totalCbAfter = this.members.reduce((sum, m) => sum + m.cbAfter, 0);
        if (totalCbAfter < 0)
            return false;
        const deficitShips = this.members.filter(m => m.cbBefore < 0);
        if (deficitShips.some(ship => ship.cbAfter < ship.cbBefore))
            return false;
        const surplusShips = this.members.filter(m => m.cbBefore > 0);
        if (surplusShips.some(ship => ship.cbAfter < 0))
            return false;
        return true;
    }
    getTotalCb() {
        return this.members.reduce((sum, m) => sum + m.cbAfter, 0);
    }
}
exports.Pool = Pool;
