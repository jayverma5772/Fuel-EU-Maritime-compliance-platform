import express from 'express';
import { getRoutesController, getRouteComparisonController, initializeControllers } from '../adapters/inbound/http/routeControllers';
import cors from 'cors'; // We need this for frontend
import { InMemoryRouteRepository } from '../adapters/outbound/memory/InMemoryRouteRepository';
import { InMemoryBankingRepository } from '../adapters/outbound/memory/InMemoryBankingRepository';
import { getCbController, bankSurplusController, applyBankedController } from '../adapters/inbound/http/bankingControllers';
import { getAdjustedCbController, createPoolController, getPoolsByYearController } from '../adapters/inbound/http/poolControllers';

const app = express();
const routeRepo = new InMemoryRouteRepository();
const bankingRepo = new InMemoryBankingRepository();
initializeControllers(routeRepo);
const port = 3001; 

app.use(cors()); 
app.use(express.json());

// API Routes
app.get('/api/routes', getRoutesController);
app.get('/api/routes/comparison', getRouteComparisonController);
app.post('/api/routes/:routeId/baseline', async (req, res) => {
  try {
    const { routeId } = req.params;
    await routeRepo.setBaseline(routeId);
    res.json({ message: 'Baseline updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error setting baseline' });
  }
});

// Banking endpoints
app.get('/compliance/cb', getCbController);
app.post('/banking/bank', bankSurplusController);
app.post('/banking/apply', applyBankedController);

// Pooling endpoints - Article 21
app.get('/compliance/adjusted-cb/:year', getAdjustedCbController);
app.post('/pools', createPoolController);
app.get('/pools/:year', getPoolsByYearController);

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});