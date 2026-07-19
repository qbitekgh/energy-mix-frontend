import { useEffect, useState } from 'react';
import { fetchEnergyMix } from './api/energyApi';
import type { EnergyMixResponse } from './types/energy';
import EnergyMixCharts from './components/EnergyMixCharts';
import ChargingWindowForm from './components/ChargingWindowForm';

function App() {
  const [energyMix, setEnergyMix] = useState<EnergyMixResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnergyMix()
      .then((result) => setEnergyMix(result))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <span className="app-eyebrow">Wielka Brytania · Sieć elektroenergetyczna</span>
        <h1>Miks energetyczny UK</h1>
        <p className="app-subtitle">
          Prognoza udziału czystej energii i optymalne okno ładowania EV, na podstawie danych{' '}
          <a href="https://carbon-intensity.github.io/api-definitions/" target="_blank" rel="noreferrer">
            Carbon Intensity API
          </a>{' '}
          (National Energy System Operator).
        </p>
      </header>

      {loading && <p>Ładowanie danych (backend może się "budzić" około 60s przy pierwszym zapytaniu)...</p>}
      {error && <p className="error-message">Błąd: {error}</p>}
      {energyMix && <EnergyMixCharts data={energyMix} />}
      {energyMix && <ChargingWindowForm />}
    </div>
  );
}

export default App;