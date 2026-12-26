import { PAYMENT_STEPS, PROCESSING_STEPS, paymentIndex, processingIndex } from '../data/scenarios';
import type { OrderView } from '../types';
import { statusHeadline } from '../lib/copy';

interface StatusPanelProps {
  view: OrderView;
}

export function StatusPanel({ view }: StatusPanelProps) {
  const currentProcessing = processingIndex(view.scenario.processingStatus);
  const currentPayment = paymentIndex(view.scenario.paymentStatus);
  const processing = PROCESSING_STEPS[currentProcessing];
  const payment = PAYMENT_STEPS[currentPayment];
  const upcoming = PROCESSING_STEPS[currentProcessing + 1];

  return (
    <section className="status-panel" aria-labelledby="status-title">
      <div className="status-now">
        <p className="eyebrow">Сейчас с заявкой</p>
        <h1 id="status-title">{statusHeadline(view)}</h1>
        <p className="lead">{processing.detail}</p>
        <div className="status-pills">
          <span className="pill pill-process">Обработка: {processing.title}</span>
          <span className={`pill ${view.scenario.paymentStatus === 'paid' ? 'pill-ok' : 'pill-pay'}`}>
            Оплата: {payment.title}
          </span>
          {view.scenario.buyerActionRequired ? (
            <span className="pill pill-action">Нужно ваше действие</span>
          ) : (
            <span className="pill pill-wait">Действий от вас не требуется</span>
          )}
        </div>
        {upcoming ? (
          <p className="next-hint">
            Дальше: <strong>{upcoming.title}</strong>. {upcoming.detail}
          </p>
        ) : (
          <p className="next-hint">Это последний этап обработки заявки.</p>
        )}
      </div>

      <div className="tracks">
        <Track
          title="Обработка заявки"
          caption="Что делает компания с составом заказа"
          steps={PROCESSING_STEPS}
          currentIndex={currentProcessing}
        />
        <Track
          title="Оплата"
          caption="Отдельный процесс, не смешивается со статусом подбора"
          steps={PAYMENT_STEPS.map((step, index) =>
            index === 0 && view.scenario.invoiceAvailable
              ? { ...step, title: 'Счёт выставлен', detail: 'По заявке уже можно скачать учебный счёт.' }
              : step,
          )}
          currentIndex={currentPayment}
        />
      </div>
    </section>
  );
}

interface TrackProps {
  title: string;
  caption: string;
  steps: { id: string; title: string; detail: string }[];
  currentIndex: number;
}

function Track({ title, caption, steps, currentIndex }: TrackProps) {
  return (
    <div className="track">
      <div className="track-head">
        <h2>{title}</h2>
        <p>{caption}</p>
      </div>
      <ol className="track-list">
        {steps.map((step, index) => {
          const state = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'todo';
          return (
            <li key={step.id} className={`track-step is-${state}`}>
              <span className="track-index" aria-hidden="true">
                {state === 'done' ? '✓' : index + 1}
              </span>
              <div>
                <p className="track-title">
                  {step.title}
                  {state === 'current' ? <span className="sr-only"> - текущий этап</span> : null}
                </p>
                <p className="track-detail">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
