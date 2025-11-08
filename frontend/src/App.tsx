import { useState } from 'react';
import { RoutesTable } from './components/RoutesTable';
import { CompareTab } from './components/CompareTab';
import BankingTab from './components/BankingTab';
import { PoolingTab } from './components/PoolingTab';

type TabType = 'routes' | 'compare' | 'banking' | 'pooling';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('routes');
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      <header className="py-8 px-4 mb-8 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-25"></div>
        <h1 className="text-5xl font-bold text-center relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-blue-300 to-blue-100 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
            Fuel EU Maritime Dashboard
          </span>
        </h1>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="mb-6 border-b border-gray-700/50 backdrop-blur-sm">
          <nav className="-mb-px flex justify-center gap-12" aria-label="Tabs">
            {[
              { id: 'routes', name: 'Routes' },
              { id: 'compare', name: 'Compare' },
              { id: 'banking', name: 'Banking' },
              { id: 'pooling', name: 'Pooling' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`
                  relative px-8 py-3 text-base font-medium transition-all duration-200
                  ${activeTab === tab.id
                    ? 'text-blue-300 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-blue-200 hover:border-b-2 hover:border-blue-400/50'
                  }
                  before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-[2px]
                  before:bg-gradient-to-r before:from-transparent before:via-blue-400/0 before:to-transparent
                  hover:before:via-blue-400/50 before:transition-all before:duration-300
                `}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Panels */}
        <div className="bg-gray-800/50 rounded-xl shadow-lg p-6 backdrop-blur-sm">
          {activeTab === 'routes' && (
            <>
              <h2 className="text-2xl font-semibold mb-6 text-blue-300">Routes</h2>
              <RoutesTable />
            </>
          )}
          {activeTab === 'compare' && (
            <>
              <h2 className="text-2xl font-semibold mb-6 text-blue-300">Compare Routes</h2>
              <CompareTab />
            </>
          )}
          {activeTab === 'banking' && (
            <>
              <h2 className="text-2xl font-semibold mb-6 text-blue-300">Banking</h2>
              <BankingTab />
            </>
          )}
          {activeTab === 'pooling' && (
            <>
              <h2 className="text-2xl font-semibold mb-6 text-blue-300">Compliance Pooling</h2>
              <PoolingTab />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;