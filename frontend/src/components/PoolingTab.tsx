import React, { useEffect, useState } from 'react';

interface ShipCompliance {
  shipId: string;
  adjustedCb: number;
}

export const PoolingTab: React.FC = () => {
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [ships, setShips] = useState<Map<string, number>>(new Map());
  const [selectedShips, setSelectedShips] = useState<ShipCompliance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdjustedCb = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://localhost:3001/compliance/adjusted-cb/${year}`);
      if (!res.ok) throw new Error('Failed to fetch adjusted CB');
      const data = await res.json();
      setShips(new Map(Object.entries(data)));
    } catch (err: any) {
      setError(err.message || 'Error fetching adjusted CB');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdjustedCb();
  }, [year]);

  const addToPool = (shipId: string) => {
    const cb = ships.get(shipId);
    if (cb !== undefined) {
      setSelectedShips([...selectedShips, { shipId, adjustedCb: cb }]);
    }
  };

  const removeFromPool = (shipId: string) => {
    setSelectedShips(selectedShips.filter(ship => ship.shipId !== shipId));
  };

  const isPoolValid = () => {
    if (selectedShips.length === 0) return false;
    
    // Sum(adjustedCB) ≥ 0
    const totalCb = selectedShips.reduce((sum, ship) => sum + ship.adjustedCb, 0);
    if (totalCb < 0) return false;

    // Check deficit ships don't get worse
    const deficitShips = selectedShips.filter(ship => ship.adjustedCb < 0);
    for (const ship of deficitShips) {
      if (ship.adjustedCb < 0) return false;
    }

    // Check surplus ships don't go negative
    const surplusShips = selectedShips.filter(ship => ship.adjustedCb > 0);
    for (const ship of surplusShips) {
      if (ship.adjustedCb < 0) return false;
    }

    return true;
  };

  const createPool = async () => {
    if (!isPoolValid()) return;
    
    try {
      const res = await fetch('http://localhost:3001/pools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ year, members: selectedShips })
      });
      
      if (!res.ok) throw new Error('Failed to create pool');
      
      // Clear selection after successful pool creation
      setSelectedShips([]);
      fetchAdjustedCb(); // Refresh the list
    } catch (err: any) {
      setError(err.message || 'Error creating pool');
    }
  };

  const totalCb = selectedShips.reduce((sum, ship) => sum + ship.adjustedCb, 0);
  const isValid = isPoolValid();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Compliance Pooling</h2>
      
      <div className="mb-4">
        <label className="block mb-2 text-gray-200">Year</label>
        <select
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
          className="p-2 w-48 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
        >
          {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-bold mb-2 text-gray-200">Available Ships</h3>
            <div className="border border-gray-700 rounded-lg p-2 bg-gray-800/50 min-h-[300px]">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <span className="text-gray-400">Loading...</span>
                </div>
              ) : error ? (
                <div className="text-red-500 p-4">{error}</div>
              ) : Array.from(ships.entries()).length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <span className="text-gray-400">No ships available for selected year</span>
                </div>
              ) : (
                Array.from(ships.entries()).map(([shipId, cb]) => (
                  <div key={shipId} className="flex justify-between items-center p-2 hover:bg-gray-700/50 rounded-md mb-1">
                    <span className="text-gray-200">{shipId}</span>
                    <div className="flex items-center">
                      <span className={cb >= 0 ? 'text-green-400' : 'text-red-400'}>
                        {cb.toFixed(2)}
                      </span>
                      <button
                        onClick={() => addToPool(shipId)}
                        className={`ml-2 px-3 py-1 rounded-md text-sm transition-colors
                          ${selectedShips.some(s => s.shipId === shipId)
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            : 'bg-blue-500 hover:bg-blue-600 text-white'
                          }`}
                        disabled={selectedShips.some(s => s.shipId === shipId)}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <div>
            <h3 className="font-bold mb-2 text-gray-200">Selected Ships</h3>
            <div className="border border-gray-700 rounded-lg p-2 bg-gray-800/50 min-h-[300px]">
              {selectedShips.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <span className="text-gray-400">No ships selected</span>
                </div>
              ) : (
                selectedShips.map((ship) => (
                  <div key={ship.shipId} className="flex justify-between items-center p-2 hover:bg-gray-700/50 rounded-md mb-1">
                    <span className="text-gray-200">{ship.shipId}</span>
                    <div className="flex items-center">
                      <span className={ship.adjustedCb >= 0 ? 'text-green-400' : 'text-red-400'}>
                        {ship.adjustedCb.toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromPool(ship.shipId)}
                        className="ml-2 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}

              <div className="mt-4 p-2 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-bold">Total CB:</span>
                  <span className={totalCb >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {totalCb.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={createPool}
              disabled={!isValid}
              className={`mt-4 w-full p-2 rounded text-white ${
                isValid ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400'
              }`}
            >
              Create Pool
            </button>
          </div>
        </div>
      )}
    </div>
  );
};