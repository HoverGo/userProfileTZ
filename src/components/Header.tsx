import { useState } from 'react';
import type { OrderView } from '../types';

interface HeaderProps {
  view: OrderView;
}

export function Header({ view }: HeaderProps) {
  const [copied, setCopied] = useState(false);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(view.number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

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
          <button type="button" className="copy-btn" onClick={copyNumber}>
            {copied ? 'Номер скопирован' : 'Скопировать номер'}
          </button>
        </div>
      </div>
    </header>
  );
}
