import React, { useEffect, useState } from 'react';

interface CbResponse {
  year: number;
  cb: number;
}

interface KpiResult {
  cb_before: number;
  applied: number;
  cb_after: number;
}

export const BankingTab: React.FC = () => {
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [cb, setCb] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [bankAmount, setBankAmount] = useState<number>(0);
  const [applyDeficit, setApplyDeficit] = useState<number>(0);
  const [lastResult, setLastResult] = useState<KpiResult | null>(null);

  const fetchCb = async (y: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://localhost:3001/compliance/cb?year=${y}`);
      if (!res.ok) throw new Error('Failed to fetch CB');
      const data: CbResponse = await res.json();
      setCb(data.cb);
    } catch (err: any) {
      setError(err.message || 'Error fetching CB');
      setCb(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCb(year);
  }, [year]);

  const handleBank = async () => {
    setError(null);
    try {
      const res = await fetch('http://localhost:3001/banking/bank', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ year, amount: bankAmount })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Bank failed');
      setLastResult(data as KpiResult);
      setCb(data.cb_after);
    } catch (err: any) {
      setError(err.message || 'Error banking surplus');
    }
  };

  const handleApply = async () => {
    setError(null);
    try {
      const res = await fetch('http://localhost:3001/banking/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ year, deficit: applyDeficit })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Apply failed');
      setLastResult(data as KpiResult);
      setCb(data.cb_after);
    } catch (err: any) {
      setError(err.message || 'Error applying banked surplus');
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-blue-300">Banking</h3>

      <div className="grid grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-sm text-gray-400">Year</label>
          <input type="number" value={year} onChange={e => setYear(Number(e.target.value))} className="mt-1 w-full bg-gray-900/50 border border-gray-700 rounded-md px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="block text-sm text-gray-400">Current CB</label>
          <div className="mt-1 text-lg font-medium text-white">{loading ? 'Loading...' : cb !== null ? `${cb}` : '—'}</div>
        </div>
        <div>
          <label className="block text-sm text-gray-400">Last Operation</label>
          <div className="mt-1 text-sm text-gray-300">{lastResult ? `cb_before: ${lastResult.cb_before}, applied: ${lastResult.applied}, cb_after: ${lastResult.cb_after}` : '—'}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-gray-800/40 rounded-lg">
          <h4 className="text-sm font-medium text-blue-300 mb-2">Bank Surplus</h4>
          <label className="block text-sm text-gray-400">Amount to bank</label>
          <input type="number" value={bankAmount} onChange={e => setBankAmount(Number(e.target.value))} className="mt-1 w-full bg-gray-900/50 border border-gray-700 rounded-md px-3 py-2 text-sm text-white" />
          <div className="mt-3">
            <button onClick={handleBank} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white">Bank</button>
          </div>
        </div>

        <div className="p-4 bg-gray-800/40 rounded-lg">
          <h4 className="text-sm font-medium text-blue-300 mb-2">Apply Banked Surplus</h4>
          <label className="block text-sm text-gray-400">Deficit to cover</label>
          <input type="number" value={applyDeficit} onChange={e => setApplyDeficit(Number(e.target.value))} className="mt-1 w-full bg-gray-900/50 border border-gray-700 rounded-md px-3 py-2 text-sm text-white" />
          <div className="mt-3">
            <button onClick={handleApply} disabled={cb !== null && cb <= 0} className={`px-4 py-2 rounded-md text-white ${cb !== null && cb <= 0 ? 'bg-gray-600 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}>
              Apply
            </button>
          </div>
        </div>
      </div>

      {error && <div className="text-sm text-red-400">{error}</div>}
    </div>
  );
};

export default BankingTab;
