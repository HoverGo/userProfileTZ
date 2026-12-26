import { totalCaption } from '../lib/copy';
import { formatMoneyCompact, formatPositions } from '../lib/format';
import type { OrderView } from '../types';

interface SummaryProps {
  view: OrderView;
  onShowPending: () => void;
}

export function Summary({ view, onShowPending }: SummaryProps) {
  const invoiceHref = `${import.meta.env.BASE_URL}invoice-demo.pdf`;
  const downloadName = `Счёт ${view.invoice.number}.pdf`;

  return (
    <aside className="summary" aria-labelledby="summary-title">
      <p className="eyebrow">Итог</p>
      <h2 id="summary-title">
        {view.hasEstimate ? formatMoneyCompact(view.estimatedTotalKopecks) : 'Суммы ещё нет'}
      </h2>
      <p className="summary-caption">{totalCaption(view)}</p>

      <dl className="summary-facts">
        <div>
          <dt>Оценено позиций</dt>
          <dd>
            {view.matchedCount} из {view.totalCount}
          </dd>
        </div>
        <div>
          <dt>Без предложения</dt>
          <dd>
            {view.pendingCount === 0 ? (
              'Нет'
            ) : (
              <button type="button" className="text-btn" onClick={onShowPending}>
                {formatPositions(view.pendingCount)}
              </button>
            )}
          </dd>
        </div>
        <div>
          <dt>Оплата</dt>
          <dd>
            {view.scenario.paymentStatus === 'paid'
              ? 'Оплачено'
              : view.scenario.paymentStatus === 'unpaid'
                ? 'Не оплачено'
                : 'Счёт ещё не выставлен'}
          </dd>
        </div>
      </dl>

      {view.scenario.invoiceAvailable ? (
        <div className="invoice-box">
          <p className="invoice-title">Учебный счёт {view.invoice.number}</p>
          <p className="invoice-note">
            {view.scenario.invoiceIsPreliminary
              ? 'Счёт предварительный: в учебном PDF только 9 подобранных позиций. Позиция 10 не включена, итог может измениться.'
              : 'Учебный документ из материалов задания. Он не предназначен для реальной оплаты.'}{' '}
            {view.scenario.itemsMode === 'complete'
              ? ' В демонстрационных состояниях после полного подбора скачивается тот же учебный PDF: отдельный счёт на 10 позиций в материалах не приложен.'
              : ''}
          </p>
          <a className="btn btn-primary btn-block" href={invoiceHref} download={downloadName}>
            Скачать счёт PDF
          </a>
        </div>
      ) : (
        <div className="invoice-box is-disabled">
          <p className="invoice-title">Счёт ещё не сформирован</p>
          <p className="invoice-note">PDF появится, когда по заявке будут первые оценённые позиции.</p>
          <button type="button" className="btn btn-block" disabled>
            Скачать счёт PDF
          </button>
        </div>
      )}
    </aside>
  );
}
