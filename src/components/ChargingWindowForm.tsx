import { useState } from 'react';
import { fetchOptimalWindow } from '../api/energyApi';
import type { OptimalWindowResponse } from '../types/energy';

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('pl-PL', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function ChargingWindowForm() {
  const [hours, setHours] = useState(2);
  const [result, setResult] = useState<OptimalWindowResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetchOptimalWindow(hours);
      setResult(response);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Wystąpił nieznany błąd');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Optymalne okno ładowania</h2>
        <p className="panel-description">
          Wybierz, na ile godzin chcesz podłączyć auto — znajdziemy przedział w najbliższych ~2 dniach,
          w którym udział czystej energii w sieci będzie najwyższy.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="charging-window-form">
        <label htmlFor="hours-input">
          Długość ładowania (1–6h):
        </label>
        <input
          id="hours-input"
          type="number"
          min={1}
          max={6}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Liczenie...' : 'Znajdź okno'}
        </button>
      </form>

      {error && <p className="error-message">Błąd: {error}</p>}

      {result && (
        <div className="charging-window-result">
          <div className="clean-energy-badge">
            {result.averageCleanEnergyPercentage.toFixed(1)}% czystej energii
          </div>
          <p>
            <strong>Od:</strong> {formatDateTime(result.start)}
          </p>
          <p>
            <strong>Do:</strong> {formatDateTime(result.end)}
          </p>
        </div>
      )}
    </section>
  );
}

export default ChargingWindowForm;