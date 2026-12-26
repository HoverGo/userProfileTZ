import { useEffect, useMemo, useState } from 'react';
import { DemoBar } from './components/DemoBar';
import { Header } from './components/Header';
import { LineItems } from './components/LineItems';
import { NextStep, confirmTarget, paidTarget } from './components/NextStep';
import { PayerDetails } from './components/PayerDetails';
import { StatusPanel } from './components/StatusPanel';
import { Summary } from './components/Summary';
import { DEFAULT_SCENARIO, buildOrderView, isScenarioId } from './data/scenarios';
import type { ScenarioId } from './types';

function readScenarioFromUrl(): ScenarioId {
  const value = new URLSearchParams(window.location.search).get('demo');
  return isScenarioId(value) ? value : DEFAULT_SCENARIO;
}

function writeScenarioToUrl(id: ScenarioId) {
  const url = new URL(window.location.href);
  url.searchParams.set('demo', id);
  window.history.replaceState({}, '', url);
}

export default function App() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>(readScenarioFromUrl);
  const view = useMemo(() => buildOrderView(scenarioId), [scenarioId]);

  useEffect(() => {
    writeScenarioToUrl(scenarioId);
    document.title = `Заявка № ${view.number} — кабинет покупателя`;
  }, [scenarioId, view.number]);

  function changeScenario(id: ScenarioId) {
    setScenarioId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="page">
      <a className="skip-link" href="#content">
        Перейти к содержимому
      </a>
      <Header view={view} />
      <main id="content" className="wrap layout">
        <div className="notice">
          Учебный прототип. Реквизиты, суммы и счёт вымышленные и не предназначены для реальных платежей.
        </div>

        <StatusPanel view={view} />

        <div className="content-grid">
          <div className="main-col">
            <NextStep
              view={view}
              onConfirmOffer={() => changeScenario(confirmTarget())}
              onDemoPay={() => changeScenario(paidTarget())}
            />
            <LineItems view={view} />
            <PayerDetails view={view} />
          </div>
          <Summary view={view} />
        </div>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>Кабинет покупателя · заявка № {view.number} · прототип без учётной системы</p>
        </div>
      </footer>
      <DemoBar current={scenarioId} onChange={changeScenario} />
    </div>
  );
}
