import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { formatMoney, formatQty } from '../lib/format';
import type { OrderView, ViewItem } from '../types';

type ItemFilter = 'all' | 'matched' | 'pending';

interface LineItemsProps {
  view: OrderView;
  highlightItemId: number | null;
}

export function LineItems({ view, highlightItemId }: LineItemsProps) {
  const [filter, setFilter] = useState<ItemFilter>('all');
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setFilter('all');
    setCompact(false);
  }, [view.scenario.id]);

  useEffect(() => {
    if (highlightItemId === null) return;
    setFilter('all');
    const node = document.getElementById(`item-${highlightItemId}`);
    node?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [highlightItemId]);

  const visibleItems = useMemo(() => {
    if (filter === 'matched') return view.items.filter((item) => item.status === 'matched');
    if (filter === 'pending') return view.items.filter((item) => item.status === 'pending');
    return view.items;
  }, [filter, view.items]);

  return (
    <section className="items-section" aria-labelledby="items-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Состав заявки</p>
          <h2 id="items-title">Товарные позиции</h2>
        </div>
        <p className="section-note">
          Подобрано {view.matchedCount} из {view.totalCount}. В каждой строке сначала ваша формулировка, затем
          предложенный товар поставщика.
        </p>
      </div>

      <div className="item-toolbar">
        <div className="filter-group" role="group" aria-label="Фильтр позиций">
          <FilterButton current={filter} value="all" onChange={setFilter}>
            Все {view.totalCount}
          </FilterButton>
          <FilterButton current={filter} value="matched" onChange={setFilter}>
            Подобрано {view.matchedCount}
          </FilterButton>
          <FilterButton
            current={filter}
            value="pending"
            onChange={setFilter}
            disabled={view.pendingCount === 0}
          >
            Без цены {view.pendingCount}
          </FilterButton>
        </div>
        <button
          type="button"
          className="text-btn"
          aria-pressed={compact}
          onClick={() => setCompact((value) => !value)}
        >
          {compact ? 'Подробный вид' : 'Краткий вид'}
        </button>
      </div>

      {visibleItems.length === 0 ? (
        <p className="empty-filter">В этом фильтре позиций нет.</p>
      ) : (
        <ol className="item-list">
          {visibleItems.map((item) => (
            <li key={item.id}>
              <LineItem item={item} compact={compact} highlighted={highlightItemId === item.id} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

interface FilterButtonProps {
  current: ItemFilter;
  value: ItemFilter;
  onChange: (value: ItemFilter) => void;
  disabled?: boolean;
  children: ReactNode;
}

function FilterButton({ current, value, onChange, disabled, children }: FilterButtonProps) {
  return (
    <button
      type="button"
      className={`filter-btn ${current === value ? 'is-active' : ''}`}
      aria-pressed={current === value}
      disabled={disabled}
      onClick={() => onChange(value)}
    >
      {children}
    </button>
  );
}

function LineItem({
  item,
  compact,
  highlighted,
}: {
  item: ViewItem;
  compact: boolean;
  highlighted: boolean;
}) {
  const pending = item.status === 'pending';
  const [questioned, setQuestioned] = useState(false);

  return (
    <article
      id={`item-${item.id}`}
      className={`item-card ${pending ? 'is-pending' : 'is-matched'} ${compact ? 'is-compact' : ''} ${
        highlighted ? 'is-highlighted' : ''
      }`}
    >
      <div className="item-top">
        <p className="item-num">Позиция {item.id}</p>
        <span className={`item-badge ${pending ? 'badge-pending' : 'badge-matched'}`}>
          {pending ? 'Ожидает подбора' : 'Подобрано'}
        </span>
      </div>

      <div className="item-names">
        <div>
          <p className="name-label">Вы запросили</p>
          <p className="name-client">{item.clientName}</p>
        </div>
        <div className="name-arrow" aria-hidden="true">
          →
        </div>
        <div>
          <p className="name-label">Предложение поставщика</p>
          {pending ? (
            <p className="name-pending">Товар ещё не подобран. Аналог и цена появятся после обработки.</p>
          ) : (
            <>
              <p className="name-supplier">{item.supplierName}</p>
              {item.supplierSku ? <p className="sku">Артикул {item.supplierSku}</p> : null}
              {!compact && item.namesDiffer ? (
                <p className="name-link">Название отличается от вашей заявки - это подобранный аналог той же позиции.</p>
              ) : null}
            </>
          )}
        </div>
      </div>

      <dl className="item-facts">
        <div>
          <dt>Количество</dt>
          <dd>{formatQty(item.quantity, item.unit)}</dd>
        </div>
        <div>
          <dt>Цена</dt>
          <dd>{pending || item.unitPriceKopecks === null ? 'Пока нет цены' : formatMoney(item.unitPriceKopecks)}</dd>
        </div>
        <div>
          <dt>Сумма</dt>
          <dd className={pending ? 'muted' : 'sum'}>
            {pending || item.lineTotalKopecks === null ? 'Не входит в итог' : formatMoney(item.lineTotalKopecks)}
          </dd>
        </div>
        {compact ? null : (
          <div>
            <dt>Срок отгрузки</dt>
            <dd>{item.shippingEta ?? 'Станет известен после подбора'}</dd>
          </div>
        )}
      </dl>

      {pending && !compact ? (
        <p className="pending-note">
          Позиция не бесплатная и не ошибочная: менеджер ещё не нашёл предложение. Пока цена не указана, строка не
          участвует в сумме заявки и не попадает в счёт.
        </p>
      ) : null}

      {!pending && !compact ? (
        <div className="item-actions">
          <button
            type="button"
            className={`text-btn ${questioned ? 'is-active' : ''}`}
            aria-pressed={questioned}
            onClick={() => setQuestioned((value) => !value)}
          >
            {questioned ? 'Вопрос по аналогу отмечен' : 'Есть вопрос по аналогу'}
          </button>
          {questioned ? (
            <p className="question-note">
              Отметка сохраняется только на этой странице. В прототипе менеджер её не получит, но так видно, какие
              строки вы хотите уточнить до подтверждения.
            </p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
