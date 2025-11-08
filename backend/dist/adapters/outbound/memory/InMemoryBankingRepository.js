"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryBankingRepository = void 0;
const MOCK_BANKS = [
    { year: 2024, cb: 100 },
    { year: 2025, cb: 0 }
];
class InMemoryBankingRepository {
    constructor() {
        this.records = [...MOCK_BANKS];
    }
    async getCb(year) {
        const rec = this.records.find(r => r.year === year);
        return rec ? rec.cb : 0;
    }
    async bankSurplus(year, amount) {
        const rec = this.records.find(r => r.year === year);
        const cb_before = rec ? rec.cb : 0;
        if (!rec)
            this.records.push({ year, cb: 0 });
        // Only bank positive amounts
        const applied = amount > 0 ? amount : 0;
        const cb_after = cb_before + applied;
        // update
        const target = this.records.find(r => r.year === year);
        target.cb = cb_after;
        return { cb_before, applied, cb_after };
    }
    async applyBankedSurplus(year, deficit) {
        const rec = this.records.find(r => r.year === year);
        const cb_before = rec ? rec.cb : 0;
        if (!rec)
            this.records.push({ year, cb: 0 });
        const target = this.records.find(r => r.year === year);
        // applied is min(cb_before, deficit) but only if cb_before > 0 and deficit > 0
        const applied = Math.max(0, Math.min(cb_before, deficit));
        target.cb = cb_before - applied;
        const cb_after = target.cb;
        return { cb_before, applied, cb_after };
    }
}
exports.InMemoryBankingRepository = InMemoryBankingRepository;
