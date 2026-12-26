import type { OrderView } from '../types';

interface HeaderProps {
  view: OrderView;
}

export function Header({ view }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            С
          </span>
          <div>
            <p className="brand-kicker">Кабинет покупателя</p>
            <p className="brand-name">Снабжение · учебный прототип</p>
          </div>
        </div>
        <div className="header-meta">
          <p>
            Заявка <strong>№ {view.number}</strong>
          </p>
          <p>{view.payer.name}</p>
        </div>
      </div>
    </header>
  );
}
