import { SCENARIOS } from '../data/scenarios';
import type { ScenarioId } from '../types';

interface DemoBarProps {
  current: ScenarioId;
  onChange: (id: ScenarioId) => void;
}

export function DemoBar({ current, onChange }: DemoBarProps) {
  return (
    <div className="demo-bar">
      <div className="wrap demo-inner">
        <div>
          <p className="demo-kicker">Только для проверки прототипа</p>
          <p className="demo-title">Состояния заявки</p>
        </div>
        <div className="demo-actions" role="group" aria-label="Демонстрационные состояния заявки">
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              className={`demo-btn ${current === scenario.id ? 'is-active' : ''}`}
              aria-pressed={current === scenario.id}
              onClick={() => onChange(scenario.id)}
            >
              {scenario.shortLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
