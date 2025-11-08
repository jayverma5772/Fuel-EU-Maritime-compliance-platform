"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryRouteRepository = void 0;
// Mock data from the assignment
const MOCK_ROUTES = [
    { routeId: 'R001', vesselType: 'Container', fuelType: 'HFO', year: 2024, ghgIntensity: 91.0, fuelConsumption: 5000, distance: 12000, totalEmissions: 4500, isBaseline: false },
    { routeId: 'R002', vesselType: 'BulkCarrier', fuelType: 'LNG', year: 2024, ghgIntensity: 88.0, fuelConsumption: 4800, distance: 11500, totalEmissions: 4200, isBaseline: false },
    { routeId: 'R003', vesselType: 'Tanker', fuelType: 'MGO', year: 2024, ghgIntensity: 93.5, fuelConsumption: 5100, distance: 12500, totalEmissions: 4700, isBaseline: true },
    { routeId: 'R004', vesselType: 'RoRo', fuelType: 'HFO', year: 2025, ghgIntensity: 89.2, fuelConsumption: 4900, distance: 11800, totalEmissions: 4300, isBaseline: false },
    { routeId: 'R005', vesselType: 'Container', fuelType: 'LNG', year: 2025, ghgIntensity: 90.5, fuelConsumption: 4950, distance: 11900, totalEmissions: 4400, isBaseline: false },
];
class InMemoryRouteRepository {
    constructor() {
        this.routes = [...MOCK_ROUTES];
    }
    async findAll() {
        return this.routes;
    }
    async setBaseline(routeId) {
        // Reset all baselines
        this.routes = this.routes.map(route => ({
            ...route,
            isBaseline: false
        }));
        // Set the new baseline
        this.routes = this.routes.map(route => ({
            ...route,
            isBaseline: route.routeId === routeId
        }));
    }
}
exports.InMemoryRouteRepository = InMemoryRouteRepository;
