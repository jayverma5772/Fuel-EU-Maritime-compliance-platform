"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPoolsByYearController = exports.createPoolController = exports.getAdjustedCbController = void 0;
const InMemoryPoolRepository_1 = require("../../outbound/memory/InMemoryPoolRepository");
const repo = new InMemoryPoolRepository_1.InMemoryPoolRepository();
const getAdjustedCbController = async (req, res) => {
    try {
        const year = parseInt(req.params.year);
        if (isNaN(year)) {
            return res.status(400).json({ message: 'Invalid year parameter' });
        }
        const result = await repo.getAdjustedCbByYear(year);
        res.json(Object.fromEntries(result));
    }
    catch (err) {
        res.status(500).json({ message: 'Error getting adjusted CB' });
    }
};
exports.getAdjustedCbController = getAdjustedCbController;
const createPoolController = async (req, res) => {
    try {
        const { year, members } = req.body;
        if (!year || !Array.isArray(members)) {
            return res.status(400).json({ message: 'Invalid request body' });
        }
        // Transform the input members to include before/after CBs
        const poolMembers = members.map(m => ({
            shipId: m.shipId,
            cbBefore: m.adjustedCb,
            cbAfter: m.adjustedCb // Initially same as before, could be adjusted by pooling logic
        }));
        const result = await repo.createPool(year, poolMembers);
        res.json(result);
    }
    catch (err) {
        res.status(err.message === 'Invalid pool configuration' ? 400 : 500)
            .json({ message: err.message || 'Error creating pool' });
    }
};
exports.createPoolController = createPoolController;
const getPoolsByYearController = async (req, res) => {
    try {
        const year = parseInt(req.params.year);
        if (isNaN(year)) {
            return res.status(400).json({ message: 'Invalid year parameter' });
        }
        const pools = await repo.getPoolsByYear(year);
        res.json(pools);
    }
    catch (err) {
        res.status(500).json({ message: 'Error getting pools' });
    }
};
exports.getPoolsByYearController = getPoolsByYearController;
