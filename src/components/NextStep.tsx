import { nextStepText } from '../lib/copy';
import type { OrderView, ScenarioId } from '../types';

interface NextStepProps {
  view: OrderView;
  onConfirmOffer: () => void;
  onDemoPay: () => void;
}

export function NextStep({ view, onConfirmOffer, onDemoPay }: NextStepProps) {
  const copy = nextStepText(view);

  return (
    <section
      className={`next-step ${view.scenario.buyerActionRequired ? 'is-action' : 'is-wait'}`}
      aria-labelledby="next-step-title"
    >
      <p className="eyebrow">Что делать дальше</p>
      <h2 id="next-step-title">{copy.title}</h2>
      <p>{copy.body}</p>
      {view.scenario.id === 'awaiting_confirmation' ? (
        <button type="button" className="btn btn-primary" onClick={onConfirmOffer}>
          Подтвердить предложение
        </button>
      ) : null}
      {view.scenario.id === 'confirmed_unpaid' ? (
        <button type="button" className="btn btn-secondary" onClick={onDemoPay}>
          Показать состояние после оплаты
        </button>
      ) : null}
    </section>
  );
}

export function confirmTarget(): ScenarioId {
  return 'confirmed_unpaid';
}

export function paidTarget(): ScenarioId {
  return 'paid_fulfillment';
}
