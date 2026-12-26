import type { OrderView } from '../types';

interface PayerDetailsProps {
  view: OrderView;
}

export function PayerDetails({ view }: PayerDetailsProps) {
  const { payer } = view;

  return (
    <section className="payer" aria-labelledby="payer-title">
      <p className="eyebrow">Реквизиты</p>
      <h2 id="payer-title">Покупатель и плательщик</h2>
      <p className="payer-lead">
        Эти данные нужны, чтобы сверить, на кого оформлена заявка и будущий счёт. Все реквизиты учебные.
      </p>
      <dl className="payer-grid">
        <div>
          <dt>Организация</dt>
          <dd>{payer.name}</dd>
        </div>
        <div>
          <dt>ИНН</dt>
          <dd>{payer.inn}</dd>
        </div>
        <div>
          <dt>КПП</dt>
          <dd>{payer.kpp}</dd>
        </div>
        <div>
          <dt>Адрес</dt>
          <dd>{payer.address}</dd>
        </div>
        <div>
          <dt>Эл. почта</dt>
          <dd>
            <a href={`mailto:${payer.email}`}>{payer.email}</a>
          </dd>
        </div>
        <div>
          <dt>Номер заявки</dt>
          <dd>№ {view.number}</dd>
        </div>
      </dl>
      <p className="payer-note">{payer.note}</p>
    </section>
  );
}
