"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryPoolRepository = void 0;
const Pool_1 = require("../../../core/domain/Pool");
class InMemoryPoolRepository {
    constructor() {
        this.pools = [];
        this.adjustedCbByYear = new Map();
        // Initialize with sample CB data for different years
        const sampleData = [
            { year: 2024, ships: [
                    { id: 'SHIP001', cb: 2.5 },
                    { id: 'SHIP002', cb: -1.2 },
                    { id: 'SHIP003', cb: 3.0 },
                    { id: 'SHIP004', cb: -0.8 }
                ] },
            { year: 2025, ships: [
                    { id: 'SHIP001', cb: 2.8 },
                    { id: 'SHIP002', cb: -0.9 },
                    { id: 'SHIP003', cb: 3.2 },
                    { id: 'SHIP004', cb: -0.5 }
                ] }
        ];
        // Populate the adjustedCbByYear map
        sampleData.forEach(yearData => {
            const yearMap = new Map();
            yearData.ships.forEach(ship => {
                yearMap.set(ship.id, ship.cb);
            });
            this.adjustedCbByYear.set(yearData.year, yearMap);
        });
    }
    async createPool(year, members) {
        const pool = new Pool_1.Pool(Date.now().toString(), year, members);
        if (!pool.validate()) {
            throw new Error("Invalid pool configuration");
        }
        this.pools.push(pool);
        return pool;
    }
    async getAdjustedCbByYear(year) {
        return this.adjustedCbByYear.get(year) || new Map();
    }
    async getPoolsByYear(year) {
        return this.pools.filter(pool => pool.year === year);
    }
}
exports.InMemoryPoolRepository = InMemoryPoolRepository;
