"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRouteComparisonController = exports.getRoutesController = exports.initializeControllers = void 0;
const GetRoutesUseCase_1 = require("../../../core/application/use-cases/GetRoutesUseCase");
const GetRouteComparisonUseCase_1 = require("../../../core/application/use-cases/GetRouteComparisonUseCase");
let routeRepo;
const initializeControllers = (repository) => {
    routeRepo = repository;
};
exports.initializeControllers = initializeControllers;
const getRoutesController = async (req, res) => {
    try {
        const getRoutesUseCase = new GetRoutesUseCase_1.GetRoutesUseCase(routeRepo);
        const routes = await getRoutesUseCase.execute();
        res.json(routes);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching routes' });
    }
};
exports.getRoutesController = getRoutesController;
const getRouteComparisonController = async (req, res) => {
    try {
        const getRouteComparisonUseCase = new GetRouteComparisonUseCase_1.GetRouteComparisonUseCase(routeRepo);
        const comparisons = await getRouteComparisonUseCase.execute();
        res.json(comparisons);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching route comparisons' });
    }
};
exports.getRouteComparisonController = getRouteComparisonController;
