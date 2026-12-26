import { useEffect, useState } from 'react';
import { nextStepText } from '../lib/copy';
import type { OrderView, ScenarioId } from '../types';

interface NextStepProps {
  view: OrderView;
  onConfirmOffer: () => void;
  onDemoPay: () => void;
  onShowItems: () => void;
}

export function NextStep({ view, onConfirmOffer, onDemoPay, onShowItems }: NextStepProps) {
  const copy = nextStepText(view);
  const [reviewed, setReviewed] = useState(false);

  useEffect(() => {
    setReviewed(false);
  }, [view.scenario.id]);

  return (
    <section
      className={`next-step ${view.scenario.buyerActionRequired ? 'is-action' : 'is-wait'}`}
      aria-labelledby="next-step-title"
    >
      <p className="eyebrow">Что делать дальше</p>
      <h2 id="next-step-title">{copy.title}</h2>
      <p>{copy.body}</p>

      <div className="next-actions">
        <button type="button" className="btn btn-secondary" onClick={onShowItems}>
          Перейти к позициям
        </button>

        {view.scenario.id === 'awaiting_confirmation' ? (
          <>
            <label className="check-row">
              <input
                type="checkbox"
                checked={reviewed}
                onChange={(event) => setReviewed(event.target.checked)}
              />
              <span>Я проверил состав, количество и сумму предложения</span>
            </label>
            <button type="button" className="btn btn-primary" onClick={onConfirmOffer} disabled={!reviewed}>
              Подтвердить предложение
            </button>
          </>
        ) : null}

        {view.scenario.id === 'confirmed_unpaid' ? (
          <button type="button" className="btn btn-secondary" onClick={onDemoPay}>
            Показать состояние после оплаты
          </button>
        ) : null}
      </div>
    </section>
  );
}

export function confirmTarget(): ScenarioId {
  return 'confirmed_unpaid';
}

export function paidTarget(): ScenarioId {
  return 'paid_fulfillment';
}
