import { formatMoney, formatQty } from '../lib/format';
import type { OrderView, ViewItem } from '../types';

interface LineItemsProps {
  view: OrderView;
}

export function LineItems({ view }: LineItemsProps) {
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
      <ol className="item-list">
        {view.items.map((item) => (
          <li key={item.id}>
            <LineItem item={item} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function LineItem({ item }: { item: ViewItem }) {
  const pending = item.status === 'pending';

  return (
    <article className={`item-card ${pending ? 'is-pending' : 'is-matched'}`}>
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
              {item.namesDiffer ? (
                <p className="name-link">Название отличается от вашей заявки — это подобранный аналог той же позиции.</p>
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
        <div>
          <dt>Срок отгрузки</dt>
          <dd>{item.shippingEta ?? 'Станет известен после подбора'}</dd>
        </div>
      </dl>

      {pending ? (
        <p className="pending-note">
          Позиция не бесплатная и не ошибочная: менеджер ещё не нашёл предложение. Пока цена не указана, строка не
          участвует в сумме заявки и не попадает в счёт.
        </p>
      ) : null}
    </article>
  );
}
