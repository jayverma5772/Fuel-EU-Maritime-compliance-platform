"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routeControllers_1 = require("../adapters/inbound/http/routeControllers");
const cors_1 = __importDefault(require("cors")); // We need this for frontend
const InMemoryRouteRepository_1 = require("../adapters/outbound/memory/InMemoryRouteRepository");
const InMemoryBankingRepository_1 = require("../adapters/outbound/memory/InMemoryBankingRepository");
const bankingControllers_1 = require("../adapters/inbound/http/bankingControllers");
const poolControllers_1 = require("../adapters/inbound/http/poolControllers");
const app = (0, express_1.default)();
const routeRepo = new InMemoryRouteRepository_1.InMemoryRouteRepository();
const bankingRepo = new InMemoryBankingRepository_1.InMemoryBankingRepository();
(0, routeControllers_1.initializeControllers)(routeRepo);
const port = 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// API Routes
app.get('/api/routes', routeControllers_1.getRoutesController);
app.get('/api/routes/comparison', routeControllers_1.getRouteComparisonController);
app.post('/api/routes/:routeId/baseline', async (req, res) => {
    try {
        const { routeId } = req.params;
        await routeRepo.setBaseline(routeId);
        res.json({ message: 'Baseline updated successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error setting baseline' });
    }
});
// Banking endpoints
app.get('/compliance/cb', bankingControllers_1.getCbController);
app.post('/banking/bank', bankingControllers_1.bankSurplusController);
app.post('/banking/apply', bankingControllers_1.applyBankedController);
// Pooling endpoints - Article 21
app.get('/compliance/adjusted-cb/:year', poolControllers_1.getAdjustedCbController);
app.post('/pools', poolControllers_1.createPoolController);
app.get('/pools/:year', poolControllers_1.getPoolsByYearController);
app.listen(port, () => {
    console.log(`Backend server running at http://localhost:${port}`);
});
